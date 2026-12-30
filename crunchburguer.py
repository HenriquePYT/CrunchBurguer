class Item:
    def __init__(self, nome: str, preco: float):
        self.nome = nome
        self.preco = preco

    @property
    def preco(self): # -> float:
        return self._preco

    @preco.setter
    def preco(self, valor): # valor: float
        if valor < 0:
            raise ValueError("O preço não pode ser negativo.")
        self._preco = float(valor)

    def __str__ (self):
        return f"{self.nome:<22} R$ {self.preco:>6.2f}"

class Pedido:
    def __init__(self):
        self._itens = []

    def adicionar(self, item): #item: Item -> None:
        self._itens.append(item)
        print(f"{item.nome} foi adicionado ao pedido!")

    def remover(self, posicao: int): #indice: integrer -> None:
        if 0 <= posicao < len(self._itens):
            removido = self._itens.pop(posicao)
            print(f"{removido.nome} foi removido do pedido.")
        else:
            print("Número Inválido.")

    @property
    def total(self): #will be transformed into a float!
        return sum(item.preco for item in self._itens)

    def mostrar(self): #  -> None:
        if not self._itens:
            print("\nSeu pedido está vazio.")
            return
        print("\n--- SEU PEDIDO ---")
        for i, item in enumerate(self._itens, start=1):
            print(f"{i}. {item}")
            print("-" * 35)
            print(f"{'TOTAL':<28} R$ {self.total:6.2f}")

def criar_cardapio():
    return [
        Item("Crunch Burguer", 14.99),
        Item("X-Crunch", 17.99),
        Item("X-Bacon", 16.99),
        Item("Crunch com Carne Dupla", 19.99),
        Item("Batata Frita (P)", 5.99),
        Item("Batata Frita (M)", 7.99),
        Item("Batata Frita (G)", 8.99),
        Item("Refrigerante Lata (350 ml)", 5.99),     
        Item("Refrigerante Garrafa PET (600 ml)", 10.99),
        Item("Refrigerante Familia (2L)", 14.99),
        ]

def main(): # -> None:
    cardapio = criar_cardapio()
    pedido = Pedido()

    while True:
        print("\n === CRUNCH BURGUER ===")
        print("1. Ver cardápio | Adicionar Item")
        print("2. Remover item do pedido")
        print("3. Ver pedido | Total")
        print("0. Sair do Crunch Burguer")

        opcao = input("Escolha uma opçao: ").strip()

        if opcao == "1":
            print("\n--- CARDÁPIO ---")
            for i, item in enumerate(cardapio, start = 1):
                print(f"{i}. {item}")

            try:
                escolha = int(input("Numero do item: ")) - 1
                if 0 <= escolha < len(cardapio):
                    pedido.adicionar(cardapio[escolha])
                else:
                    print("Item inexistente.")
            except ValueError:
                print("Digite apenas um número.")
        
        elif opcao == "2":
            pedido.mostrar()
            if pedido._itens:
                try:
                    numero = int(input("Número do item para remover: ")) - 1
                    pedido.remover(numero)
                except ValueError:
                    print("Digite apeans um número.")

        elif opcao == "3":
            pedido.mostrar()

        elif opcao == "0":
            pedido.mostrar()
            print("Obrigado pela prefêrencia!")
            break
        else:
            print("Opção Inválida.")

if __name__ == "__main__":
    main()