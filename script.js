const container = document.getElementById('userContainer');
const loader = document.getElementById('loader');

async function fetchUsers() {
    try {
        loader.style.display = 'block';
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        console.log('Fetched users:', users);

        displayUsers(users);

    } catch (error) {
        container.innerHTML = '<p class="error">Error loading data..........</p>';
        console.error('Error fetching users:', error);
    }
    finally {
        loader.style.display = 'none';
    }
}

fetchUsers();

function displayUsers(users) {
    users.forEach(user => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        `;
        container.appendChild(card);
    });
}