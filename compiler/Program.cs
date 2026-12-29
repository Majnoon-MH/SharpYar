using System.Reflection;
using System.Reflection.Metadata;
using System.Runtime.InteropServices.JavaScript;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using System.Text;
using System.Globalization;

public partial class Lab
{
    static void Main() {}
    static readonly string[] Names = ["System.Private.CoreLib","System.Runtime","System.Console","System.Linq","System.Collections","System.Runtime.Extensions","System.Threading.Tasks","System.Threading","System.Text.RegularExpressions","System.ObjectModel","System.Collections.Concurrent","System.Memory","System.Text.Json","System.Net.Http","System.Net.Primitives","System.ComponentModel","System.ComponentModel.Primitives","System.ComponentModel.TypeConverter","System.IO.FileSystem","System.Text.Encoding.Extensions","System.Runtime.InteropServices","System.Linq.Expressions","netstandard"];
    static MetadataReference[] refs;
    static unsafe MetadataReference Ref(string name) {
        var asm = name == "System.Private.CoreLib" ? typeof(object).Assembly : Assembly.Load(name);
        if (!asm.TryGetRawMetadata(out byte* ptr, out int size)) throw new Exception(name);
        return AssemblyMetadata.Create(ModuleMetadata.CreateFromMetadata((IntPtr)ptr, size)).GetReference();
    }
    class LimitedOutput : StringWriter
    {
        void Check(int n) { if (GetStringBuilder().Length + n > 16000) throw new Exception("Output limit: 16000 characters"); }
        public override void Write(char c) { Check(1); base.Write(c); }
        public override void Write(string s) { Check(s?.Length ?? 0); base.Write(s); }
        public override void Write(char[] a, int i, int n) { Check(n); base.Write(a,i,n); }
    }
    // Browser WASM has no native stdin. Route ReadLine calls to the editor input.
    class RedirectInput : CSharpSyntaxRewriter
    {
        public override SyntaxNode VisitInvocationExpression(Microsoft.CodeAnalysis.CSharp.Syntax.InvocationExpressionSyntax node)
        {
            if(node.Expression.ToString() is "Console.ReadLine" or "System.Console.ReadLine" && node.ArgumentList.Arguments.Count==0)
                return SyntaxFactory.ParseExpression("global::LabInput.reader.ReadLine()").WithTriviaFrom(node);
            return base.VisitInvocationExpression(node);
        }
    }
    [JSExport]
    public static async Task<string> Run(string src, string input)
    {
        var output = new LimitedOutput();
        var original = (Console.Out, Console.Error);
        try {
            refs ??= Names.Select(Ref).ToArray();
            var tree = CSharpSyntaxTree.ParseText("""
global using System;
global using System.Collections.Generic;
global using System.Linq;
global using System.IO;
global using System.Threading;
global using System.Threading.Tasks;
#line 1 "Program.cs"
""" + "\n" + src);
            tree = tree.WithRootAndOptions(new RedirectInput().Visit(tree.GetRoot()), tree.Options);
            var reader=CSharpSyntaxTree.ParseText("internal static class LabInput { public static System.IO.StringReader reader = new System.IO.StringReader(" + SymbolDisplay.FormatLiteral(input,true) + "); }");
            var app = CSharpCompilation.Create("User"+Guid.NewGuid().ToString("N"), [tree,reader], refs, 
                new CSharpCompilationOptions(OutputKind.ConsoleApplication, concurrentBuild:false));
            using var stream = new MemoryStream();
            var result = app.Emit(stream);
            if (!result.Success) return "error\n"+string.Join("\n", result.Diagnostics.Where(x=>x.Severity==DiagnosticSeverity.Error).Take(5));
            var asm = Assembly.Load(stream.ToArray());
            var main = asm.EntryPoint!;
            if (main.Name=="<Main>") {
                var asyncMain = main.DeclaringType!.GetMethods(BindingFlags.Static | BindingFlags.NonPublic | BindingFlags.Public)
                    .FirstOrDefault(m=>(m.Name=="<Main>$"||m.Name=="Main") && typeof(Task).IsAssignableFrom(m.ReturnType));
                if (asyncMain!=null) main=asyncMain;
            }
            Console.SetOut(output);
            Console.SetError(output);
            
            var answer = main.Invoke(null,main.GetParameters().Length==0?null:[Array.Empty<string>()]);
            if (answer is Task t) await t;
            return "ok\n"+output.ToString();
        } catch(Exception e) {
            var problem=e.GetBaseException();
            return "error\n"+output.ToString()+problem.GetType().Name+": "+problem.Message;
        } finally { Console.SetOut(original.Item1); Console.SetError(original.Item2); }
    }
}