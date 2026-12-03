param([switch]$NoSign)

$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSHOME 'Modules/Microsoft.PowerShell.Utility/Microsoft.PowerShell.Utility.psd1')
$repository = Split-Path -Parent $PSScriptRoot
$target = 'x86_64-pc-windows-msvc'
$hostTarget = & rustc --print host-tuple
if ($LASTEXITCODE -ne 0 -or $hostTarget -ne $target) {
    throw "The Ledger Windows installer requires the $target Rust toolchain."
}

$release = '9.1'
$packageName = "ffmpeg-$release-essentials_build"
$downloadUrl = "https://github.com/GyanD/codexffmpeg/releases/download/$release/$packageName.zip"
$expectedHash = 'B9BBBB3ACECE000CBEEC994F856649354E52C773807841E78908374B24D658FD'
$toolsDirectory = Join-Path $repository 'native/target/video-tools'
New-Item -ItemType Directory -Force -Path $toolsDirectory | Out-Null
$archive = Join-Path $toolsDirectory "$packageName.zip"
$files = @(
    @{ Entry = 'bin/ffmpeg.exe'; Name = "ffmpeg-$target.exe"; Hash = 'ED8F66CB877087A96F5BBB40A2944F0E764F2AD8870D5CB647360D912E62BC07' }
    @{ Entry = 'bin/ffprobe.exe'; Name = "ffprobe-$target.exe"; Hash = 'DF0199F606FAA88E9AD192732A7C3987ACFB647663534C297772E17730611A08' }
    @{ Entry = 'LICENSE'; Name = 'LICENSE'; Hash = '8CEB4B9EE5ADEDDE47B31E975C1D90C73AD27B6B165A1DCD80C7C545EB65B903' }
    @{ Entry = 'README.txt'; Name = 'README.txt'; Hash = '693A04EB542211FCEB84169B073578311C0FED751D716FF90806E0818C71E780' }
)
$unstaged = @($files | Where-Object {
    $path = Join-Path $toolsDirectory $_.Name
    -not (Test-Path -LiteralPath $path -PathType Leaf) -or
        (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash -ne $_.Hash
})

if ($unstaged.Count -gt 0) {
    if (-not (Test-Path -LiteralPath $archive)) {
        $download = "$archive.$([guid]::NewGuid()).part"
        try {
            & curl.exe --fail --silent --show-error --location --connect-timeout 15 --max-time 300 --output $download $downloadUrl
            if ($LASTEXITCODE -ne 0) { throw 'The FFmpeg archive download failed.' }
            if ((Get-FileHash -LiteralPath $download -Algorithm SHA256).Hash -ne $expectedHash) {
                throw 'The downloaded FFmpeg archive did not match the pinned SHA-256.'
            }
            Move-Item -LiteralPath $download -Destination $archive
        } finally {
            if (Test-Path -LiteralPath $download) { Remove-Item -LiteralPath $download }
        }
    }
    if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash -ne $expectedHash) {
        throw "FFmpeg archive checksum mismatch. Remove the invalid cached archive at $archive and retry."
    }

    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [IO.Compression.ZipFile]::OpenRead($archive)
    try {
        foreach ($file in $unstaged) {
            $entry = $zip.GetEntry("$packageName/$($file.Entry)")
            if (-not $entry) { throw "The pinned FFmpeg archive is missing $($file.Entry)." }
            $destination = Join-Path $toolsDirectory $file.Name
            $temporary = "$destination.$([guid]::NewGuid()).part"
            try {
                [IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $temporary)
                if ((Get-FileHash -LiteralPath $temporary -Algorithm SHA256).Hash -ne $file.Hash) {
                    throw "The extracted $($file.Name) did not match the pinned SHA-256."
                }
                if (Test-Path -LiteralPath $destination -PathType Leaf) {
                    [IO.File]::Replace($temporary, $destination, [NullString]::Value)
                } else {
                    [IO.File]::Move($temporary, $destination)
                }
            } finally {
                if (Test-Path -LiteralPath $temporary) { Remove-Item -LiteralPath $temporary }
            }
        }
    } finally {
        $zip.Dispose()
    }
}

Push-Location -LiteralPath $repository
try {
    $buildArgs = @('exec', 'tauri', 'build', '--config', 'native/tauri.windows-installer.conf.json', '--ci')
    if ($NoSign) { $buildArgs += '--no-sign' }
    & pnpm @buildArgs '--' '--locked'
    exit $LASTEXITCODE
} finally {
    Pop-Location
}
