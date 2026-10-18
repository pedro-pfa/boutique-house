/* Gênesis House: catálogo (20 produtos fictícios, 5 por categoria).
   Se alguma imagem falhar, o site mostra um placeholder SVG automaticamente.
   Para usar as tuas fotos, troca os URLs do array "imagens". */
const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;
const POOL = {
  Roupa: ["1441986300917-64674bd600d8","1445205170230-053b83016050","1434389677669-e08b4cac3105","1523381210434-271e8be1f52b","1490481651871-ab68de25d43d","1515886657613-9f3515b0c78f","1496747611176-843222e1e57c","1591047139829-d91aecb6caea"],
  "Acessórios": ["1523275335684-37898b6baf30","1572635196237-14b3f281503f","1553062407-98eeb64c6a62","1584917865442-de89df76afd3","1511499767150-a48a237f0083","1611085583191-a3b181a88401","1590874103328-eac38a683ce7","1606760227091-3dd870d97f1d"],
  Perfumes: ["1541643600914-78b084683601","1523293182086-7651a899d37f","1594035910387-fea47794261f","1592945403244-b3fbafd7f539","1587017539504-67cfbddac569","1615634260167-c8cdede054de","1619994403073-2cec844b8e63","1588405748880-12d1d2a59d75"],
  "Calçado": ["1542291026-7eec264c27ff","1549298916-b41d501d3772","1491553895911-0055eca6402d","1560343090-f0409e92791a","1595950653106-6c9ebd614d3a","1543163521-1bf539c55dd2","1608231387042-66d1773070a5","1460353581641-37baddab0fa2"]
};
const TAM = {
  Roupa: ["P","M","G","GG"],
  "Acessórios": ["Único"],
  Perfumes: ["50 ml","100 ml"],
  "Calçado": ["37","38","39","40","41","42","43"]
};
let _id = 0, _n = {};
function P(nome, categoria, genero, preco, descricao, cores, tamanhos) {
  const i = _n[categoria] = (_n[categoria] ?? -1) + 1;      // posição dentro da categoria
  const pool = POOL[categoria];
  const imagens = Array.from({ length: 5 }, (_, k) => U(pool[(i * 2 + k) % pool.length]));
  return { id: ++_id, nome, categoria, genero, preco, descricao, cores, tamanhos: tamanhos || TAM[categoria], imagens };
}
const PRODUTOS = [
  P("Vestido Midi em Seda","Roupa","Feminina",45000,"Vestido midi de caimento fluido, em tecido acetinado com toque macio. Ideal para jantares e cerimónias.",["Branco","Preto","Azul"]),
  P("Camisa de Linho Clássica","Roupa","Masculina",28000,"Camisa de linho leve e respirável, corte direito e acabamento impecável para o dia a dia elegante.",["Branco","Azul","Bege"]),
  P("Blazer Estruturado","Roupa","Feminina",62000,"Blazer de ombros definidos e forro suave. Dá sofisticação imediata a qualquer composição.",["Preto","Branco","Azul"]),
  P("Calças de Alfaiataria","Roupa","Masculina",38000,"Calças de corte reto em tecido encorpado, com vinco permanente e cintura confortável.",["Preto","Azul","Cinzento"]),
  P("Conjunto Essencial","Roupa","Unissexo",35000,"Conjunto de duas peças em algodão premium, pensado para conforto sem abrir mão do estilo.",["Branco","Preto","Bege"]),
  P("Relógio Dourado Clássico","Acessórios","Unissexo",85000,"Relógio de mostrador minimalista e bracelete dourada. Resistente a salpicos e de leitura fácil.",["Dourado","Prateado"]),
  P("Mala Tote em Couro","Acessórios","Feminina",72000,"Mala espaçosa em couro, com bolso interior e fecho magnético. Cabe o portátil e o essencial.",["Preto","Castanho","Bege"]),
  P("Óculos de Sol Aviador","Acessórios","Masculina",24000,"Armação metálica leve com lentes de proteção UV400. Um clássico que nunca sai de moda.",["Dourado","Preto"]),
  P("Cinto de Couro Artesanal","Acessórios","Masculina",18000,"Cinto em couro legítimo com fivela dourada, trabalhado à mão e feito para durar.",["Preto","Castanho"]),
  P("Lenço de Seda Estampado","Acessórios","Feminina",15000,"Lenço quadrado de toque sedoso. Usa-o no pescoço, no cabelo ou preso à mala.",["Azul","Bege","Branco"]),
  P("Eau de Parfum Âmbar","Perfumes","Feminina",58000,"Fragrância quente com notas de âmbar, baunilha e flor de laranjeira. Fixação longa.",["Frasco dourado","Frasco transparente"]),
  P("Cedro e Couro","Perfumes","Masculina",52000,"Aroma amadeirado e marcante, com cedro, couro e um fundo de especiarias suaves.",["Frasco preto","Frasco transparente"]),
  P("Névoa Branca","Perfumes","Unissexo",48000,"Perfume limpo e luminoso, com almíscar branco, pera e musgo. Serve para todos os dias.",["Frasco transparente","Frasco dourado"]),
  P("Rosa Dourada","Perfumes","Feminina",64000,"Rosa-de-damasco com toques de mel e sândalo. Elegante, envolvente e delicado.",["Frasco dourado","Frasco rosa"]),
  P("Noite de Oud","Perfumes","Unissexo",70000,"Oud profundo com incenso e âmbar. Um perfume intenso, pensado para a noite.",["Frasco preto","Frasco dourado"]),
  P("Sandália de Salto Bloco","Calçado","Feminina",32000,"Sandália com salto bloco estável e tiras ajustáveis. Elegante e confortável o dia inteiro.",["Preto","Branco","Bege"],["36","37","38","39","40","41"]),
  P("Sapato Oxford","Calçado","Masculina",46000,"Oxford em couro com sola flexível e cordões encerados, para ocasiões formais.",["Preto","Castanho"],["40","41","42","43","44","45"]),
  P("Sapatilha Urbana","Calçado","Unissexo",30000,"Sapatilha minimalista com palmilha acolchoada. Combina com tudo e aguenta a rotina.",["Branco","Preto","Bege"],["37","38","39","40","41","42","43","44"]),
  P("Mocassim de Couro","Calçado","Masculina",40000,"Mocassim flexível, forrado em couro, para vestir sem esforço e com classe.",["Castanho","Preto","Azul"],["40","41","42","43","44","45"]),
  P("Scarpin Nude","Calçado","Feminina",38000,"Scarpin de bico fino e salto médio, num tom que alonga a perna e combina com tudo.",["Bege","Preto"],["36","37","38","39","40","41"])
];
