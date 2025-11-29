const input_name = document.querySelector('.input_name')
const name_change = document.querySelector('.name_change')
const change = document.querySelector('.change')
let new_name = document.querySelector('#new_name')
let text_name = document.querySelector('#text_name')
const save = document.querySelector('.save')

const tools = document.querySelector('.tools')
const input_tool = document.querySelector('#text_tool')
const plus = document.querySelector('.plus')


change.addEventListener('click',() => {
    name_change.style.display = 'none'
    input_name.style.display = 'flex'
})

save.addEventListener('click', () => {
    if(new_name.value.trim()) {
    text_name.innerHTML = new_name.value.trim()
    }
    input_name.style.display = 'none'
    name_change.style.display = 'flex'
    new_name.value = ''
})


function createTool(tool_name) {
    const tool_span = document.createElement('div')
    tool_span.className = 'tool'
    tool_span.textContent = tool_name
    return tool_span
}

function addTool() {
    const toolName = input_tool.value.trim()
    if (toolName) {
        const newTool = createTool(toolName)
        tools.appendChild(newTool)
    }
    input_tool.value = ''
    input_tool.focus()
}

plus.addEventListener('click', addTool)



