$outDir = "C:\Users\DELL\Desktop\New folder\venturesnodes\out"
$zipPath = "C:\Users\DELL\Desktop\New folder\venturesnodes\out.zip"

if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($outDir, $zipPath, [System.IO.Compression.CompressionLevel]::Optimal, $false)

$size = (Get-Item $zipPath).Length / 1MB
Write-Host "Successfully generated $zipPath ($([math]::Round($size, 2)) MB)"

