import { useState } from "react";
import { Bookmark, Heart } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";

export function SaveFavoriteButton({
  kind,
  targetId,
}: {
  kind: "composer" | "article";
  targetId: string;
}) {
  const { user, portal, refreshPortal, apiRequest } = useAcademy();
  const [notice, setNotice] = useState("");

  const active =
    kind === "composer"
      ? Boolean(portal?.favoriteComposerIds.includes(targetId))
      : Boolean(portal?.savedArticleIds.includes(targetId));

  async function toggle() {
    if (!user) {
      setNotice("Entre pelo Portal do Aluno para salvar itens na sua biblioteca de estudos.");
      return;
    }
    const res = await apiRequest("/api/student/action", {
      method: "POST",
      body: JSON.stringify(
        kind === "composer"
          ? { action: "toggle_favorite_composer", composerId: targetId }
          : { action: "toggle_save_article", articleId: targetId }
      ),
    });
    if (res.ok) {
      await refreshPortal();
      setNotice("");
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={toggle}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
          active
            ? "bg-wine text-gold border-wine"
            : "border-wine/30 text-wine hover:bg-wine/10"
        }`}
      >
        {kind === "composer" ? <Heart className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
        <span>
          {kind === "composer"
            ? active
              ? "Compositor Favorito"
              : "Favoritar Compositor"
            : active
              ? "Salvo na Biblioteca"
              : "Salvar Artigo"}
        </span>
      </button>
      {notice && <span className="text-xs text-wine">{notice}</span>}
    </div>
  );
}
