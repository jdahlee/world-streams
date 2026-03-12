import StreamIFrame from "@/components/StreamIFrame";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full items-center py-32 px-16 bg-white dark:bg-black">
        <div>This is my home page</div>
        <div className="mt-10">
          <StreamIFrame streamLink={"ahSMyLJcp48"}></StreamIFrame>
        </div>
      </main>
    </div>
  );
}
