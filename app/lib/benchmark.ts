//While you could just run your code and hope it's fast, this utility gives you hard data on where your application is slowing down.


// app/lib/benchmark.ts
export async function benchmark<T>(
  label: string, 
  fn: () => Promise<T>
): Promise<T> {
  const start = Date.now();
  try {
    const result = await fn();
    const end = Date.now();
    console.log(`\x1b[36m[BENCHMARK] ${label}: ${end - start}ms\x1b[0m`);
    return result;
  } catch (error) {
    throw error;
  }
}