export default function Exercicio12({
    produtos = [
        { id: 1, nome: 'Teclado' },
        { id: 2, nome: 'Mouse' },
    ],
}) {
    return (
        <div className="cartao">
            <ul>
                {produtos.map((item) => (
                    <li key={item.id}>{item.nome}</li>
                ))}
            </ul>
        </div>
    );
}
