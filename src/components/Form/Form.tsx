import './form.css'

function Form()
{
    return (
        <form>
            <input id='lugar' type='text' placeholder='Search for a place...' />
            <button id='btn-pesquisar' type='submit'>Search</button>
        </form>
    )
}

export default Form