import { Children, cloneElement, isValidElement, type CSSProperties, type ReactNode } from "react";

// Título que entra palavra por palavra: cada palavra sobe com efeito de mola e sai do desfoque (estilo Apple).
// A animação é só CSS (globals.css, .palavra): nas seções acompanha a rolagem, na capa toca uma vez.
// Navegador sem suporte ou com "reduzir movimento": o título aparece parado e inteiro.
type Props = { as?: "h1" | "h2"; className?: string; style?: CSSProperties; children: ReactNode };

export default function Titulo({ as: Tag = "h2", className = "", style, children }: Props) {
  let i = 0;

  // Cada palavra ganha a sua faixa de rolagem, começando um pouco depois da anterior.
  const palavrasDe = (texto: string) =>
    texto.split(/(\s+)/).map((parte) => {
      if (!parte.trim()) return parte;
      const inicio = 3 + Math.min(i * 2.2, 16);
      const estilo = { "--i": i, animationRange: `cover ${inicio.toFixed(1)}vh cover ${(inicio + 34).toFixed(1)}vh` } as CSSProperties;
      return (
        <span key={"p" + i++} className="palavra" style={estilo}>
          {parte}
        </span>
      );
    });

  // Junta os textos vizinhos (ex.: "desde " + 1980 + ".") e quebra também o que está dentro de <span>.
  const quebrar = (no: ReactNode): ReactNode[] => {
    const saida: ReactNode[] = [];
    let texto = "";
    const soltar = () => {
      if (texto) saida.push(...palavrasDe(texto));
      texto = "";
    };
    for (const filho of Children.toArray(no)) {
      if (typeof filho === "string" || typeof filho === "number") texto += filho;
      else {
        soltar();
        saida.push(isValidElement<{ children?: ReactNode }>(filho) ? cloneElement(filho, undefined, ...quebrar(filho.props.children)) : filho);
      }
    }
    soltar();
    return saida;
  };

  return (
    <Tag className={"palavras " + className} style={style}>
      {quebrar(children)}
    </Tag>
  );
}
