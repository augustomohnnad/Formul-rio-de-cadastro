// Verifico se tem algo salvo no meu web Storage API em localStorage
document.addEventListener('DOMContentLoaded', () => {
    const dadosSalvos = localStorage.getItem('Formulário');

    if(dadosSalvos) {
        const user = JSON.parse(dadosSalvos)
        
        document.getElementById("nome").value = user.nome || "";
        document.getElementById("endereco").value = user.endereco || "";
        document.getElementById("cep").value = user.cep || "";
        document.getElementById("email").value = user.email || "";

    }

});

// Requisitando os dados do cep pela API via cep
document.getElementById("cep").addEventListener('blur', async (event) => {
    
    const element = event.target;
    const cepInformado = element.value;

    if (cepInformado.length !== 8) {
        alert("Por favor, digite um CEP válido com 8 dígitos.");
        return;
    }
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cepInformado}/json/`);

        if (!response.ok) {
            throw new Error(`Erro HTTP! Status: ${response.status}`);
        }

        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado.");
            return;
        }

        document.getElementById('endereco').value = data.logradouro || "";
    } catch (error) {
        console.error(`Erro ao buscar o CEP: ${error.message}`);
    }
})

// evita que o formulario recarrega e perca os dados apos o submit
document.querySelector('form').addEventListener('submit', (Event) => {
    Event.preventDefault();
    const user = {
        nome: document.getElementById("nome").value,
        endereco: document.getElementById("endereco").value,
        cep: document.getElementById("cep").value,
        email: document.getElementById("email").value

    }

    localStorage.setItem("Formulário", JSON.stringify(user));
    alert('Cadastro salvo com sucesso!')
})



