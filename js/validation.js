// js/validation.js

// Objeto para aplicar máscaras (corrigindo o bug do telefone)
const masks = {
    cpf(value) {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    },
    cep(value) {
        return value
            .replace(/\D/g, '')
            .replace(/^(\d{5})(\d)/, '$1-$2');
    }
    // Não temos máscara de telefone, então o bug original desaparece.
};

// Função para mostrar o erro
function showError(input, message) {
    const formGroup = input.parentElement;
    const errorDisplay = formGroup.querySelector('.form-error-message');
    
    input.classList.add('is-invalid'); // Adiciona uma classe para CSS (opcional)
    errorDisplay.textContent = message;
    errorDisplay.style.display = 'block';
}

// Função para limpar o erro
function clearError(input) {
    const formGroup = input.parentElement;
    const errorDisplay = formGroup.querySelector('.form-error-message');
    
    input.classList.remove('is-invalid'); // Remove a classe
    errorDisplay.textContent = '';
    errorDisplay.style.display = 'none';
}

// Função que valida um campo individual
function validateField(input) {
    // Usamos a API de validação do HTML5
    if (input.validity.valid) {
        clearError(input);
        return true;
    } else {
        // Mostra a mensagem de erro padrão do navegador
        showError(input, input.validationMessage);
        return false;
    }
}

// Função principal de inicialização da validação
function initFormValidation(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    // 1. Validação "ao vivo" (enquanto digita) e máscaras
    form.addEventListener('input', (e) => {
        const input = e.target;
        
        // Aplica a máscara correspondente ao ID
        if (input.id in masks) {
            input.value = masks[input.id](input.value);
        }

        // Valida o campo após aplicar a máscara
        if (input.hasAttribute('required') || input.hasAttribute('pattern')) {
            validateField(input);
        }
    });

    // 2. Validação no "Submit"
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio do formulário
        
        const inputs = form.querySelectorAll('input[required], input[pattern]');
        let isFormValid = true;

        // Valida todos os campos de uma vez
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        // Se tudo estiver OK, exibe sucesso (e enviaria os dados)
        if (isFormValid) {
            alert('Cadastro enviado com sucesso!');
            form.reset();
        } else {
            alert('Por favor, corrija os erros no formulário.');
        }
    });
}

// Exporta a função principal
export { initFormValidation };