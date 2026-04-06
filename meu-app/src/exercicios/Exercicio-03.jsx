export default function ListaInvisivel() {
    const compras = ['Ovo', 'Leite', 'Pão'];

    return (
        <div className="cartao">
            <ul>
                {compras.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
