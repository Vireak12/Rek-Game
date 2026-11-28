import Image from "next/image";
import type { PieceKind, Player } from "@/lib/game";

export default function PieceArtwork({ owner, kind }: { owner: Player; kind: PieceKind }) {
  const pieceName = kind === "king" ? "boss" : "member";
  return (
    <Image
      src={`/images/${pieceName}_${owner}.png`}
      alt=""
      aria-hidden="true"
      width={128}
      height={128}
      draggable={false}
      className="piece-artwork"
    />
  );
}
