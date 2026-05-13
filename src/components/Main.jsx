import { useState } from "react";
import Button from "./Button";
import Card from "./Card";

function Main() {

  const [destaque, setDestaque] = useState(false);

  function mostrarDestaque() {
    setDestaque(!destaque);
  }

  return (
    <main className="main">

      <h1>Bem-vindo à TechConnect</h1>

      <p>
        Somos uma empresa especializada em soluções tecnológicas,
        desenvolvimento web e inovação digital.
      </p>

      <div className="cards">

        <Card
          titulo="Desenvolvimento Web"
          descricao="Criamos sites modernos e responsivos."
          destaque={destaque}
        />

        <Card
          titulo="Aplicativos Mobile"
          descricao="Aplicativos Android e iOS personalizados."
          destaque={destaque}
        />

        <Card
          titulo="Banco de Dados"
          descricao="Gerenciamento e segurança de dados."
          destaque={destaque}
        />

      </div>

      <Button
        texto="Mostrar Destaque"
        acao={mostrarDestaque}
        classe="btn-destaque"
      />

    </main>
  );
}

export default Main;