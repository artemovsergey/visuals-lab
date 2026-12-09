using System.Diagnostics;

const int N = 20_000_000;
const int WARM = 2_000_000;

static double Measure(Action<int> body, int n)
{
    GC.Collect();
    GC.WaitForPendingFinalizers();
    var sw = Stopwatch.StartNew();
    for (var i = 0; i < n; i++) body(i);
    sw.Stop();
    return sw.Elapsed.TotalNanoseconds / n;
}

static double Median(params double[] values)
{
    Array.Sort(values);
    return values[values.Length / 2];
}

for (var i = 0; i < WARM; i++) { _ = i; }

var results = new (string Name, double Ns)[4];
int si = 0; long sl = 0; double sd = 0; decimal sm = 0;
results[0] = ("int", Median(
    Measure(i => si += i, N), Measure(i => si += i, N), Measure(i => si += i, N)));
results[1] = ("long", Median(
    Measure(i => sl += i, N), Measure(i => sl += i, N), Measure(i => sl += i, N)));
results[2] = ("double", Median(
    Measure(i => sd += i, N), Measure(i => sd += i, N), Measure(i => sd += i, N)));
results[3] = ("decimal", Median(
    Measure(i => sm += i, N), Measure(i => sm += i, N), Measure(i => sm += i, N)));
GC.KeepAlive(si); GC.KeepAlive(sl); GC.KeepAlive(sd); GC.KeepAlive(sm);
Console.WriteLine($"{{\"n\":{N},\"unit\":\"ns/op\",\"results\":[");
for (var i = 0; i < results.Length; i++)
{
    var comma = i == results.Length - 1 ? "" : ",";
    Console.WriteLine($"  {{\"type\":\"{results[i].Name}\",\"ns\":{results[i].Ns:F4}}}{comma}");
}
Console.WriteLine("]}");
