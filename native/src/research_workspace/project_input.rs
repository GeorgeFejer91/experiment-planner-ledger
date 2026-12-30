//! Physical Planner project layout. Recipe paths remain assets/stimuli/...
use super::*;

#[derive(Debug, Clone, PartialEq, Eq)]
pub(super) struct ProjectInput {
    pub library: PathBuf,
    pub cache: PathBuf,
    library_identity: DirectoryIdentity,
    cache_identity: DirectoryIdentity,
}

pub(super) fn legacy_layout(root: &Path) -> ResearchResult<bool> {
    let exists = |name: &str| root.join(name).try_exists().map_err(CommandError::io);
    if exists("Input/Videos")? || exists("Input/Library")? {
        return Ok(false);
    }
    if exists("assets")? {
        return Ok(true);
    }
    for directory in WORKSPACE_LIBRARY_NAMES {
        if !exists(directory)? {
            return Ok(false);
        }
    }
    Ok(true)
}

pub(super) fn initialize(root: &Path, namespace: &Path) -> ResearchResult<WorkspaceLibraries> {
    let input = ensure_exact_child_directory(root, "Input")?;
    let videos = ensure_exact_child_directory(&input, "Videos")?;
    ensure_exact_child_directory(&videos, "Originals")?;
    ensure_exact_child_directory(&videos, "Converted")?;
    ensure_exact_child_directory(&input, "Library")?;
    ensure_exact_child_directory(root, "Output")?;

    // Private authoring state is disposable. Reopening depends only on the project.
    let key = format!("{:x}", Sha256::digest(root.as_os_str().as_encoded_bytes()));
    let projects = ensure_exact_child_directory(namespace, "projects")?;
    let cache = ensure_exact_child_directory(&projects, &key)?;
    ensure_exact_child_directory(&cache, "questionnaires")?;
    validate(root, &cache)
}

pub(super) fn validate(root: &Path, cache: &Path) -> ResearchResult<WorkspaceLibraries> {
    let (input, input_id) = validate_exact_child_directory(root, "Input")?;
    let (videos, videos_id) = validate_exact_child_directory(&input, "Videos")?;
    let (stimuli, originals_id) = validate_exact_child_directory(&videos, "Originals")?;
    let (package_assets, package_assets_identity) =
        validate_exact_child_directory(&videos, "Converted")?;
    let (outputs, output_id) = validate_exact_child_directory(root, "Output")?;
    let (library, library_identity) = validate_exact_child_directory(&input, "Library")?;
    let (questionnaire_assets, questionnaire_assets_identity) =
        validate_exact_child_directory(cache, "questionnaires")?;
    let cache_identity =
        directory_identity(&fs::symlink_metadata(cache).map_err(CommandError::io)?);
    Ok(WorkspaceLibraries {
        project: Some(ProjectInput {
            library,
            cache: cache.to_owned(),
            cache_identity,
            library_identity,
        }),
        stimuli,
        settings: cache.to_owned(),
        outputs,
        recovery: cache.to_owned(),
        package_assets,
        questionnaire_assets,
        identities: [input_id, videos_id, originals_id, output_id],
        package_assets_identity,
        questionnaire_assets_identity,
    })
}

pub(crate) fn study_slug(id: &str) -> ResearchResult<String> {
    if id.is_empty()
        || id.len() > 128
        || !id.bytes().enumerate().all(|(index, byte)| {
            byte.is_ascii_alphanumeric() || (index > 0 && matches!(byte, b'-' | b'_'))
        })
    {
        return Err(CommandError::invalid_contract(
            "Enter a valid study ID before importing or saving.",
        ));
    }
    Ok(id.to_ascii_lowercase().replace('_', "-"))
}

impl WorkspaceService {
    pub(crate) fn recipe_directory(
        &self,
        workspace_id: Option<&str>,
    ) -> ResearchResult<(PathBuf, bool)> {
        let guard = self.lock_selected();
        let workspace = guard
            .as_ref()
            .ok_or_else(CommandError::workspace_required)?;
        if workspace_id.is_some_and(|id| id != workspace.id) {
            return Err(CommandError::workspace_required());
        }
        Ok(match validate_selected_workspace(workspace)?.project {
            Some(project) => (project.library, true),
            None => (workspace.root.clone(), false),
        })
    }

    pub(crate) fn select_recipe_project(
        &self,
        path: &Path,
    ) -> ResearchResult<Option<WorkspaceStatus>> {
        let Some(library) = path.parent().filter(|p| p.ends_with("Input/Library")) else {
            return Ok(None);
        };
        let root = library
            .parent()
            .and_then(Path::parent)
            .ok_or_else(CommandError::workspace_required)?;
        self.select(root.to_owned()).map(Some)
    }

    pub(crate) fn rescan_originals(
        &self,
        workspace_id: &str,
        study_id: Option<&str>,
    ) -> ResearchResult<RescanResult> {
        if let Some(id) = study_id {
            let libraries = self.with_libraries(workspace_id, |libraries| Ok(libraries.clone()))?;
            if libraries.project.is_some() {
                let mut sources = Vec::new();
                for entry in fs::read_dir(&libraries.stimuli).map_err(CommandError::io)? {
                    let entry = entry.map_err(CommandError::io)?;
                    let path = entry.path();
                    stimulus_authoring::ordinary(&path)?;
                    if entry.file_type().map_err(CommandError::io)?.is_file()
                        && is_playable_import_video(&path)
                    {
                        sources.push(ImportedVideo {
                            relative_path: portable_import_relative_path(Path::new(
                                &entry.file_name(),
                            ))?,
                            source: path,
                        });
                        if sources.len() > MAX_SCAN_FILES {
                            return Err(CommandError::forbidden("Originals exceeds 10000 videos."));
                        }
                    }
                }
                sources.sort_by(|a, b| a.relative_path.cmp(&b.relative_path));
                import(&libraries, sources, id)?;
            }
        }
        self.rescan_planner_videos(workspace_id)
    }
}

fn copy_new(source: &Path, target: &Path, expected: &(String, u64)) -> ResearchResult<()> {
    let mut input = open_read_locked(source)?;
    let mut output = create_new(target)?;
    let result = (|| {
        std::io::copy(&mut input, &mut output).map_err(CommandError::io)?;
        output.sync_all().map_err(CommandError::io)?;
        if hash_file(target)? != *expected {
            return Err(CommandError::forbidden("The video changed during import."));
        }
        Ok(())
    })();
    drop(output);
    if result.is_err() {
        let _ = fs::remove_file(target);
    }
    result
}

fn copy_original(
    source: &Path,
    destination: &Path,
    digest: &(String, u64),
) -> ResearchResult<PathBuf> {
    let name = source
        .file_name()
        .and_then(|s| s.to_str())
        .ok_or_else(|| CommandError::forbidden("Invalid original video name."))?;
    let target = destination.join(name);
    if target.try_exists().map_err(CommandError::io)? {
        stimulus_authoring::ordinary(&target)?;
        if !target.is_file() || (&target != source && hash_file(&target)? != *digest) {
            return Err(CommandError::forbidden(format!(
                "Originals already contains a different file named {name}. Rename the incoming file before importing it."
            )));
        }
    } else {
        copy_new(source, &target, digest)?;
    }
    Ok(target)
}

fn video_stem(path: &Path) -> ResearchResult<&str> {
    path.file_stem()
        .and_then(|s| s.to_str())
        .ok_or_else(|| CommandError::forbidden("A video name is not valid Unicode."))
}

struct TemporaryVideo(PathBuf);
impl Drop for TemporaryVideo {
    fn drop(&mut self) {
        let _ = fs::remove_file(&self.0);
    }
}

pub(super) fn import(
    libraries: &WorkspaceLibraries,
    sources: Vec<ImportedVideo>,
    study_id: &str,
) -> ResearchResult<()> {
    let slug = study_slug(study_id)?;
    let suffix = format!("_{slug}_");
    let mut next = 0u64;
    let mut existing = HashMap::<String, Vec<PathBuf>>::new();
    for entry in fs::read_dir(&libraries.package_assets).map_err(CommandError::io)? {
        let path = entry.map_err(CommandError::io)?.path();
        stimulus_authoring::ordinary(&path)?;
        if !path.is_file()
            || !path
                .extension()
                .is_some_and(|e| e.eq_ignore_ascii_case("mp4"))
        {
            continue;
        }
        if let Some((stem, number)) = video_stem(&path)?.rsplit_once(&suffix) {
            if let Ok(index) = number.parse::<u64>() {
                next = next.max(index);
                existing.entry(stem.to_owned()).or_default().push(path);
            }
        }
    }
    for source in sources {
        if source.source.starts_with(&libraries.package_assets) {
            continue;
        }
        stimulus_authoring::ordinary(&source.source)?;
        let digest = hash_file(&source.source)?;
        let original = copy_original(&source.source, &libraries.stimuli, &digest)?;
        let stem = video_stem(&original)?;
        let matches = existing.get(stem).map(Vec::as_slice).unwrap_or_default();
        let ready = html_video_ready(&original, &ffprobe_video(&original)?);
        let temporary;
        let (video, expected) = if ready {
            (original.as_path(), digest)
        } else {
            let cache = libraries.settings.join(format!("{}.sha256", digest.0));
            if cache.try_exists().map_err(CommandError::io)? {
                stimulus_authoring::ordinary(&cache)?;
                let saved = fs::read_to_string(&cache).map_err(CommandError::io)?;
                let mut reusable = false;
                for path in matches {
                    if hash_file(path)?.0 == saved {
                        reusable = true;
                        break;
                    }
                }
                if reusable {
                    continue;
                }
            }
            temporary = TemporaryVideo(libraries.settings.join(format!("{}.mp4", Uuid::new_v4())));
            convert_video_for_html(&original, &temporary.0)?;
            if !html_video_ready(&temporary.0, &ffprobe_video(&temporary.0)?)
                || hash_file(&original)? != digest
            {
                return Err(CommandError::forbidden(
                    "The prepared video could not be verified.",
                ));
            }
            let converted = hash_file(&temporary.0)?;
            write_replacing(&cache, converted.0.as_bytes())?;
            (temporary.0.as_path(), converted)
        };
        let mut reusable = false;
        for path in matches {
            if hash_file(path)? == expected {
                reusable = true;
                break;
            }
        }
        if reusable {
            continue;
        }
        next = next
            .checked_add(1)
            .ok_or_else(|| CommandError::forbidden("Video sequence exhausted."))?;
        let name = format!("{stem}{suffix}{next:03}.mp4");
        portable_import_relative_path(Path::new(&name))?;
        let target = libraries.package_assets.join(name);
        copy_new(video, &target, &expected)?;
        existing.entry(stem.to_owned()).or_default().push(target);
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    struct Fixture {
        root: PathBuf,
        project: PathBuf,
        service: WorkspaceService,
        id: String,
    }

    impl Fixture {
        fn new() -> Self {
            let root = std::env::temp_dir().join(format!("ledger-project-{}", Uuid::new_v4()));
            let project = root.join("research");
            fs::create_dir_all(&project).unwrap();
            let service = WorkspaceService::new(root.join("private")).unwrap();
            let status = service.select(project.clone()).unwrap();
            assert!(status.project_input);
            Self {
                root,
                project,
                service,
                id: status.workspace_id.unwrap(),
            }
        }
    }

    impl Drop for Fixture {
        fn drop(&mut self) {
            fs::remove_dir_all(&self.root).unwrap();
        }
    }

    #[test]
    fn project_input_owns_only_originals_converted_library_and_output() {
        let f = Fixture::new();
        let user_bytes = b"synthetic authoring input";
        let digest = format!("{:x}", Sha256::digest(user_bytes));
        let receipt = f
            .service
            .store_questionnaire_asset(&f.id, "study", "en", "txt", &digest, user_bytes)
            .unwrap();
        assert!(!f.project.join(receipt.relative_path).exists());
        let library = f.project.join("Input/Library");
        assert_eq!(
            f.service.recipe_directory(Some(&f.id)).unwrap(),
            (library.canonicalize().unwrap(), true)
        );
        assert!(f.service.recipe_directory(Some("wrong")).is_err());
        assert_eq!(fs::read_dir(&f.project).unwrap().count(), 2);
        assert_eq!(fs::read_dir(f.project.join("Input")).unwrap().count(), 2);
        assert_eq!(
            fs::read_dir(f.project.join("Input/Videos"))
                .unwrap()
                .count(),
            2
        );
        for folder in [
            "Input/Library",
            "Input/Videos/Originals",
            "Input/Videos/Converted",
            "Output",
        ] {
            assert_eq!(fs::read_dir(f.project.join(folder)).unwrap().count(), 0);
        }
        let other = f.root.join("legacy");
        fs::create_dir_all(other.join("assets/stimuli")).unwrap();
        assert!(!f.service.select(other.clone()).unwrap().project_input);
        assert!(!other.join("Input").exists());
        assert!(f
            .service
            .select_recipe_project(&other.join("legacy.json"))
            .unwrap()
            .is_none());
        let reopened = f
            .service
            .select_recipe_project(&library.join("study-one_2026-01-02_r001.json"))
            .unwrap()
            .unwrap();
        assert!(reopened.project_input);
        assert_eq!(
            f.service.selected_root().unwrap(),
            f.project.canonicalize().unwrap()
        );
        fs::remove_dir(f.project.join("Input/Videos/Originals")).unwrap();
        assert!(!f.service.status().libraries_ready);
        assert!(f
            .service
            .recipe_directory(reopened.workspace_id.as_deref())
            .is_err());
    }

    #[test]
    fn project_input_never_renames_or_overwrites_a_conflicting_original() {
        let f = Fixture::new();
        let originals = f.project.join("Input/Videos/Originals");
        let incoming = f.root.join("clip.mp4");
        fs::write(&incoming, b"first").unwrap();
        let target = copy_original(&incoming, &originals, &hash_file(&incoming).unwrap()).unwrap();
        assert_eq!(target, originals.join("clip.mp4"));
        assert_eq!(
            copy_original(&incoming, &originals, &hash_file(&incoming).unwrap()).unwrap(),
            target
        );
        fs::write(&incoming, b"second").unwrap();
        let error =
            copy_original(&incoming, &originals, &hash_file(&incoming).unwrap()).unwrap_err();
        assert!(error.message.contains("Rename the incoming file"));
        assert_eq!(fs::read(target).unwrap(), b"first");
        assert_eq!(fs::read_dir(originals).unwrap().count(), 1);
    }

    #[test]
    fn project_input_fails_closed_on_unsafe_study_or_invalid_media() {
        let f = Fixture::new();
        let source = f.root.join("video.mp4");
        fs::write(&source, b"not a video").unwrap();
        for id in ["", "..", "study/subdir", "name:stream", "_invalid"] {
            assert!(f
                .service
                .import_paths(&f.id, vec![source.clone()], Some(id))
                .is_err());
        }
        assert_eq!(
            fs::read_dir(f.project.join("Input/Videos/Originals"))
                .unwrap()
                .count(),
            0
        );
        assert!(f
            .service
            .import_paths(&f.id, vec![source], Some("study"))
            .is_err());
        assert_eq!(
            fs::read(f.project.join("Input/Videos/Originals/video.mp4")).unwrap(),
            b"not a video"
        );
        assert_eq!(
            fs::read_dir(f.project.join("Input/Videos/Converted"))
                .unwrap()
                .count(),
            0
        );
    }

    #[test]
    #[ignore = "requires the packaged FFmpeg and ffprobe binaries"]
    fn project_input_real_media_import_rescan_and_preview() {
        let f = Fixture::new();
        let clips = f.root.join("source");
        let originals = f.project.join("Input/Videos/Originals");
        let converted = f.project.join("Input/Videos/Converted");
        let source = clips.join("a/Sunset Beach.mp4");
        let other = clips.join("b/Sunrise.mp4");
        let external = originals.join("Night.avi");
        for (path, color, codec) in [
            (&source, "blue", "libx264"),
            (&other, "red", "libx264"),
            (&external, "green", "mpeg4"),
        ] {
            fs::create_dir_all(path.parent().unwrap()).unwrap();
            let status = video_tool_command("AFFECT_RESEARCH_FFMPEG", "ffmpeg")
                .args([
                    "-loglevel",
                    "error",
                    "-f",
                    "lavfi",
                    "-i",
                    &format!("color=c={color}:s=160x90:r=15:d=1"),
                    "-c:v",
                    codec,
                    "-threads",
                    "1",
                ])
                .arg(path)
                .status()
                .unwrap();
            assert!(status.success());
        }
        let id = Some("Emotional_Reactivity");
        let first = f
            .service
            .import_playable_paths(&f.id, vec![clips.clone()], id)
            .unwrap();
        assert_eq!(first.stimuli.len(), 2);
        for (input, name, number) in [(&source, "Sunset Beach", "001"), (&other, "Sunrise", "002")]
        {
            let original = originals.join(format!("{name}.mp4"));
            let copy = converted.join(format!("{name}_emotional-reactivity_{number}.mp4"));
            assert_eq!(fs::read(input).unwrap(), fs::read(&original).unwrap());
            assert_eq!(fs::read(input).unwrap(), fs::read(&copy).unwrap());
            assert_eq!(
                resolve_planner_video_asset(
                    &converted.canonicalize().unwrap(),
                    &format!("stimuli/{name}_emotional-reactivity_{number}.mp4")
                )
                .unwrap()
                .path,
                copy.canonicalize().unwrap()
            );
        }
        let again = f.service.import_paths(&f.id, vec![clips], id).unwrap();
        assert_eq!(again.stimuli.len(), 2);
        let result = f.service.rescan_originals(&f.id, id).unwrap();
        assert_eq!(result.stimuli.len(), 3);
        let night = converted.join("Night_emotional-reactivity_003.mp4");
        assert!(html_video_ready(&night, &ffprobe_video(&night).unwrap()));
        assert_ne!(hash_file(&night).unwrap(), hash_file(&external).unwrap());
        let summary = &result.stimuli[0];
        f.service
            .issue_media_url(
                &f.id,
                &summary.workspace_file_id,
                &summary.sha256,
                summary.byte_length,
                &summary.mime_type,
            )
            .unwrap();
        assert_eq!(
            f.service.rescan_originals(&f.id, id).unwrap().stimuli.len(),
            3
        );
        let original = originals.join("Sunset Beach.mp4");
        fs::copy(&other, original).unwrap();
        let revised = f.service.rescan_originals(&f.id, id).unwrap();
        assert_eq!(revised.stimuli.len(), 4);
        assert_eq!(
            fs::read(converted.join("Sunset Beach_emotional-reactivity_001.mp4")).unwrap(),
            fs::read(&source).unwrap()
        );
        assert_eq!(
            fs::read(converted.join("Sunset Beach_emotional-reactivity_004.mp4")).unwrap(),
            fs::read(&other).unwrap()
        );
    }
}
