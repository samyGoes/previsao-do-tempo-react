import './form.css'

function Form()
{
    return (
        <form id="form-pesquisa">
            <input id='lugar' type='text' placeholder='Search for a place...' />
            <button id='btn-pesquisar' type='submit'>Search</button>
        </form>
    )
}

export default Form