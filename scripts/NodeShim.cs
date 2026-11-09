using System;
using System.Diagnostics;
using System.Text;

class NodeShim {
    static int Main(string[] args) {
        if (args.Length == 1 && (args[0] == "-v" || args[0] == "--version")) {
            Console.WriteLine("v20.18.0");
            return 0;
        }

        string bunPath = @"C:\Users\DELL\.bun\bin\bun.exe";
        StringBuilder arguments = new StringBuilder();
        arguments.Append("run ");

        foreach (string arg in args) {
            if (arg.Contains(" ") || arg.Contains("\"")) {
                arguments.Append("\"" + arg.Replace("\"", "\\\"") + "\" ");
            } else {
                arguments.Append(arg + " ");
            }
        }

        ProcessStartInfo psi = new ProcessStartInfo {
            FileName = bunPath,
            Arguments = arguments.ToString().TrimEnd(),
            UseShellExecute = false,
            CreateNoWindow = false
        };

        try {
            using (Process process = Process.Start(psi)) {
                process.WaitForExit();
                return process.ExitCode;
            }
        } catch (Exception ex) {
            Console.Error.WriteLine("NodeShim Error: " + ex.Message);
            return 1;
        }
    }
}

