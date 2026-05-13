function Button({ texto, acao, classe }) {
  return (
    <button onClick={acao} className={classe}>
      {texto}
    </button>
  );
}

export default Button;