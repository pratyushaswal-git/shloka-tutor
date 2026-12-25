/** Run `work` on every item, at most `limit` at a time. Fails at the end, so one bad item does not waste the rest. */
export async function inParallel<T>(items: T[], limit: number, work: (item: T) => Promise<unknown>) {
  const queue = [...items];
  const errors: unknown[] = [];
  const worker = async () => {
    for (let item = queue.shift(); item !== undefined; item = queue.shift())
      await work(item).catch((error) => errors.push(error));
  };
  await Promise.all(Array.from({ length: limit }, worker));
  if (errors.length > 0) throw new AggregateError(errors, errors.map(String).join("\n"));
}
