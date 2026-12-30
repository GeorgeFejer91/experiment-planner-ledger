!include LogicLib.nsh

!macro NSIS_HOOK_POSTINSTALL
  Push $0
  Push $1
  Push $2

  ; FOLDERID_Downloads with KF_FLAG_CREATE follows Windows folder redirection.
  System::Call 'shell32::SHGetKnownFolderPath(g "{374DE290-123F-4565-9164-39C4925E467B}", i 0x8000, p 0, *p .r1) i.r0'
  ${If} $0 == 0
    System::Call '*$1(&w${NSIS_MAX_STRLEN} .r2)'
  ${EndIf}
  System::Call 'ole32::CoTaskMemFree(p r1)'

  ClearErrors
  ${If} $0 == 0
  ${AndIf} $2 != ""
    ; Leave pre-existing projects to the app's layout detection on launch.
    StrCpy $2 "$2\Affect Research\Experiment Planner\workspace"
    ${Unless} ${FileExists} "$2\*.*"
      CreateDirectory "$2\Input\Videos\Originals"
      CreateDirectory "$2\Input\Videos\Converted"
      CreateDirectory "$2\Input\Library"
      CreateDirectory "$2\Output"
    ${EndUnless}
  ${Else}
    SetErrors
  ${EndIf}
  ${If} ${Errors}
    MessageBox MB_OK|MB_ICONSTOP "Setup could not create the Experiment Planner video library in your Downloads folder." /SD IDOK
    SetErrorLevel 1
    Abort
  ${EndIf}

  Pop $2
  Pop $1
  Pop $0
!macroend
