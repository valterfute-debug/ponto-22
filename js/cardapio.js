const items =
  `Tropa 22|8530|5830|Muçarela, calabresa, bacon, frango, catupiry e cebola
Brasa 22|7030|5030|Muçarela, calabresa, bacon, molho especial e cebola
Calabresa|6600|4330|Calabresa, muçarela, cebola e orégano
Marguerita|6130|4030|Muçarela, tomate, manjericão, azeitona e orégano
4 Queijos|6930|0|Muçarela, catupiry, parmesão e provolone
Água na Boca|7530|5030|Calabresa, muçarela, bacon, alho e cebola
Alho|6330|5030|Muçarela, alho, parmesão, azeitona e orégano
Bacon|6930|4630|Muçarela, bacon, tomate, azeitona e orégano
Baiana|6930|5030|Calabresa, pimenta, cebola, tomate e muçarela
Bauru|6400|4530|Muçarela, presunto, tomate, azeitona e orégano
Calabresa com Catupiry|7630|4430|Calabresa, muçarela, catupiry e azeitona
Costela|8830|5030|Costela, muçarela, catupiry e azeitona
Costela Crisp|8230|4530|Costela desfiada, muçarela, cebola crisp e azeitona
Frango com Catupiry|6900|4730|Frango desfiado, muçarela e catupiry
Lombo|8400|4900|Muçarela, lombo, catupiry, orégano e azeitona
Majestosa|9030|6030|Muçarela, presunto, bacon, palmito, milho e catupiry
Muçarela|5500|3730|Muçarela, tomate, azeitona e orégano
Palmito|0|4530|Palmito, muçarela e azeitona
Palmito com Catupiry|6430|4930|Palmito, muçarela e catupiry
Pepperoni|7930|4930|Pepperoni, muçarela, tomate, azeitona e orégano
Picanha com Queijo Coalho|9930|6030|Picanha, queijo coalho, cebola e muçarela
Portuguesa|7230|4830|Muçarela, presunto, calabresa, ovo, cebola, ervilha e azeitona
Rúcula com Tomate Seco|6030|4830|Muçarela, rúcula e tomate seco
Strogonoff Filé Mignon|9030|5330|Strogonoff de carne, muçarela, catupiry e batata palha
Vegetariana|7230|5230|Muçarela, tomate, cebola, palmito, milho e azeitona
Banana Nevada|8330|4530|Banana, chocolate branco e canela
Bombom de Uva|8530|5130|Chocolate branco, uvas e chocolate ao leite
Brigadeiro|8000|4330|Brigadeiro
Camafeu|8600|5500|Doce de leite, chocolate branco e nozes
Chocolate ao Leite|5900|4030|Chocolate ao leite
Confete|7530|4530|Chocolate ao leite e confetes
Dois Amores|6630|4430|Chocolate ao leite e chocolate branco
Morango|7030|4930|Chocolate ao leite e morangos
Nutella|8330|5030|Nutella
Água com gás|530
Água sem gás|430
Água tônica|730
Coca-Cola 2L|1830
Coca-Cola lata|730
Coca-Cola Zero 2L|1830
Fanta Guaraná lata|730
Fanta Laranja lata|730
Fanta Uva lata|730
Guaraná Antártica lata|730
Red Bull|1500
Sprite lata|730`
    .split("\n")
    .map((line, id) => {
      let [name, g, b, desc] = line.split("|");
      return {
        id,
        name,
        g: +g,
        b: +b || 0,
        desc: desc || "",
        cat: !desc ? "Bebidas" : id >= 25 ? "Doces" : "Salgadas",
      };
    });
