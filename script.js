const form = document.querySelector("#cadastroForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fields = [
    { id: 'primeiroNome', label: 'Primeiro Nome', validador: nameIsValid },
    { id: 'ultimoNome', label: 'Último Nome', validador: nameIsValid },
    { id: 'rg', label: 'RG', validador: notEmpty },
    { id: 'cpf', label: 'CPF', validador: cpfIsValid },
    { id: 'email', label: 'E-mail', validador: emailIsValid },
    { id: 'telefone', label: 'Telefone', validador: telefoneIsValid },
    { id: 'logradouro', label: 'Logradouro', validador: selectIsValid },
    { id: 'endereco', label: 'Endereço', validador: notEmpty },
    { id: 'complemento', label: 'Complemento', validador: optionalText },
    { id: 'cidade', label: 'Cidade', validador: nameIsValid },
    { id: 'estado', label: 'Estado', validador: selectIsValid },
    { id: 'cep', label: 'CEP', validador: cepIsValid },
    { id: 'curso', label: 'Curso', validador: optionalText },
    { id: 'anoConclusao', label: 'Ano de Conclusão', validador: anoConclusaoIsValid }
  ];

  const iconErro = '<i class="fa-solid fa-circle-exclamation"></i>';

  fields.forEach(function (field) {
    const input = document.getElementById(field.id);
    const inputBox = input.closest('.input_box');
    const erroSpan = inputBox.querySelector('.erro');
    erroSpan.innerHTML = '';
    inputBox.classList.remove('invalid');
    inputBox.classList.add('valid');

    const fieldValidador = field.validador(input.value);
    if (!fieldValidador.isValid) {
      erroSpan.innerHTML = `${iconErro} ${fieldValidador.errorMensagem}`;
      inputBox.classList.add('invalid');
      inputBox.classList.remove('valid');
    }
  });

  
  const radios = document.getElementsByName("escolaridade");
  const radioContainer = document.querySelector(".radio_container");
  const radioErro = radioContainer.querySelector(".erro");
  radioErro.innerHTML = "";
  const checked = [...radios].some(r => r.checked);
  if (!checked) {
    radioErro.innerHTML = `${iconErro} Selecione um grau de instrução`;
  }
});

function isEmpty(value) {
  return value.trim() === "";
}

function notEmpty(value) {
  return { isValid: !isEmpty(value), errorMensagem: isEmpty(value) ? "Campo obrigatório" : null };
}

function nameIsValid(value) {
  if (isEmpty(value)) return { isValid: false, errorMensagem: "Campo obrigatório" };
  if (value.length < 3) return { isValid: false, errorMensagem: "Mínimo 3 caracteres" };
  const regex = /^[a-zA-ZÀ-ÿ\s]+$/;
  if (!regex.test(value)) return { isValid: false, errorMensagem: "Somente letras permitidas" };
  return { isValid: true };
}

function emailIsValid(value) {
  if (isEmpty(value)) return { isValid: false, errorMensagem: "E-mail é obrigatório" };
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(value) ? { isValid: true } : { isValid: false, errorMensagem: "E-mail inválido" };
}

function telefoneIsValid(value) {
  if (isEmpty(value)) return { isValid: false, errorMensagem: "Telefone é obrigatório" };
  const regex = /^\(\d{2}\)\d{4,5}-\d{4}$/; 
  return regex.test(value) ? { isValid: true } : { isValid: false, errorMensagem: "Formato: (99)99999-9999" };
}

function cpfIsValid(value) {
  if (isEmpty(value)) return { isValid: false, errorMensagem: "CPF é obrigatório" };
  const regex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
  return regex.test(value) ? { isValid: true } : { isValid: false, errorMensagem: "Formato: 000.000.000-00" };
}

function cepIsValid(value) {
    if (isEmpty(value)) return { isValid: false, errorMensagem: "CEP é obrigatório" };
    const regex = /^\d{5}-?\d{3}$/; 
    
  }

function selectIsValid(value) {
  return value === "" ? { isValid: false, errorMensagem: "Seleção obrigatória" } : { isValid: true };
}

function optionalText(value) {
  return { isValid: true };
}

function anoConclusaoIsValid(value) {
  if (isEmpty(value)) return { isValid: true }; 
  const year = new Date(value).getFullYear();
  if (year < 1900 || year > 2099) {
    return { isValid: false, errorMensagem: "Ano deve estar entre 1900 e 2099" };
  }
  return { isValid: true };
}
