import collaborators from './collaborators.js'
import users from './users.js'

const usersContainer = document.querySelector('.users-container')
  users.forEach(users => {
    usersContainer.innerHTML += `
      <a href="${users.link}" class="person" target="_blank">
        <div class="person-image">
          <img src="${users.image}" alt="Usuário imagem">
        </div>
        <div class="person-info">
          <span class="person-name">${users.name}</span>
        </div>
      </a>
    `
  })
const container = document.querySelector(".section-contributors .users-container")

collaborators.forEach(collaborators => {
  container.innerHTML += `
    <div class="person">
      <div class="person-image">
        <img src="${collaborators.image}" alt="${collaborators.name}"/>
      </div>
      <div class="person-info">
        <a class ="person-name" href="${collaborators.link}" target="_blank" rel="noopener noreferrer">
          ${collaborators.name}
        </a>
      </div>
      </div>
    `
})
