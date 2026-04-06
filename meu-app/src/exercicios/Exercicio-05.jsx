export default function ListagemAntiga() {
    const itens = ['Espada', 'Escudo', 'Poção'];

    return (
        <div className="cartao">
            <ul>
                {itens.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
