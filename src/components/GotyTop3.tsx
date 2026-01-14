import Image from "next/image";
import { dbConnect } from "@/lib/db";
import Goty from "@/models/Goty";

export default async function GotyTop3({ year }: { year: number }) {
  await dbConnect();
  const list = await Goty.find({ year }).sort({ rank: 1 }).lean();

  if (!list.length) return null;

  return (
    <div className="rounded-2xl border bg-white/5 p-4 mt-6">
      <div className="mb-3 text-lg font-semibold">GOTY Race (My top 3)</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/*bullets */}
        <ul className="space-y-2">
          {list.map((item: any) => (
            <li key={item._id?.toString?.() ?? item._id} className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">
                {item.rank}
              </span>
              <span>{item.title}</span>
            </li>
          ))}
        </ul>

        {/*thumbnails */}
        <div className="grid grid-cols-3 gap-2">
          {list.map((item: any) => (
            <div
              key={`img_${item._id?.toString?.() ?? item._id}`}
              className="relative h-20 w-full rounded-lg overflow-hidden bg-black/20"
            >
              {item.coverUrl && (
                <Image src={item.coverUrl} alt={item.title} fill className="object-cover" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
