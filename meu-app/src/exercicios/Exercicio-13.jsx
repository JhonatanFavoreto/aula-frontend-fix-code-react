export default function Exercicio13({ isVip = true }) {
    return (
        <div className="cartao">
            <h1>Bem Vindo</h1>
            {isVip && <p>Voce tem acesso ao lounge secreto!</p>}
        </div>
    );
}
