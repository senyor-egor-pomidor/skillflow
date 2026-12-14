param([string]$Directory = 'design-qa')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType=WindowsRuntime]
$methods = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 }
$operation = $methods | Where-Object { $_.IsGenericMethod -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
$action = $methods | Where-Object { !$_.IsGenericMethod -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' } | Select-Object -First 1
function Read-Operation($Async,$Type) {
  $task = $operation.MakeGenericMethod($Type).Invoke($null,@($Async))
  $task.Wait()
  return $task.Result
}
$path = (Resolve-Path (Join-Path $Directory 'pitch.pdf')).Path
$inputStream = [System.IO.MemoryStream]::new([IO.File]::ReadAllBytes($path))
$randomAccess = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($inputStream)
$pdf = Read-Operation ([Windows.Data.Pdf.PdfDocument]::LoadFromStreamAsync($randomAccess)) ([Windows.Data.Pdf.PdfDocument])
if ($pdf.PageCount -ne 10) { throw "Expected 10 slides, got $($pdf.PageCount)" }
for ($index=0; $index -lt $pdf.PageCount; $index++) {
  $page=$pdf.GetPage($index)
  $stream=[Windows.Storage.Streams.InMemoryRandomAccessStream]::new()
  try {
    $render=$action.Invoke($null,@($page.RenderToStreamAsync($stream)))
    $render.Wait()
    $stream.Seek(0)
    $reader=[System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($stream)
    $out=[System.IO.File]::Create((Join-Path (Split-Path $path) ("pdf-page-{0:00}.jpg" -f ($index+1))))
    try {$reader.CopyTo($out)} finally {$out.Dispose();$reader.Dispose()}
  } finally {if ($page -is [IDisposable]) {([IDisposable]$page).Dispose()}}
}
Write-Output "Rendered $($pdf.PageCount) PDF pages."
