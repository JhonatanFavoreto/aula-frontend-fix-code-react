import { useState } from 'react';

export default function ContadorTravado() {
    const [cliques, setCliques] = useState(0);

    function acionarBotao() {
        setCliques((valorAtual) => valorAtual + 1);
    }

    return (
        <div className="cartao">
            <h1>Total de Cliques: {cliques}</h1>
            <button onClick={acionarBotao}>Aumentar</button>
        </div>
    );
}
