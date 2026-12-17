// 1. Tangkap elemen DOM
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const todoCount = document.getElementById('todo-count');
const filterButtons = document.querySelectorAll('.filter-btn');

// 2. State aplikasi : baca dari localStorage, atau mulai dengan array kosong
let todos = JSON.parse(localStorage.getItem('daftar tugas')) || [];
let filterAktif = 'semua';

// Fungsi helper untuk menyimpan ke localStorage
function simpanKeStorage() {
    localStorage.setItem('daftar tugas', JSON.stringify(todos));
}

// 3. Fungsi READ: Render daftar tugas ke HTML
function renderTodos() {
    todoList.innerHTML = '';

    // Saring data berdasarkan tombol filter yang sedang aktif
    const filteredTodos = todos.filter(function(todo){
        if (filterAktif === 'aktif') return !todo.selesai;
        if (filterAktif === 'selesai') return todo.selesai;
        return true;
    });

    // Hitung sisa tugas yang belum selesai
    const sisaTugas = todos.filter(function(todo){
        return !todo.selesai;
    }). length;
    todoCount.textContent = `${sisaTugas} tugas tersisa`;

    // Jika kosong, tampilkan pesan ramah
    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li class="empty-state"> Belum ada tugas di daftar ini</li>';
        return;
    }

    // Buat elemen <li> untuk setiap tugas 
    filteredTodos.forEach(function(todo){
        const li = document.createElement('li');
        li.className = 'todo-item';

        const divKiri = document.createElement('div');
        divKiri.className = 'todo-left';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.selesai;
        checkbox.addEventListener('change', function(){
            toggleSelesai(todo.id);
        });

        const spanText = document.createElement('span');
        spanText.className = 'todo-teks' + (todo.selesai ? 'selesai' : '');
        spanText.textContent = todo.teks;

        divKiri.appendChild(checkbox);
        divKiri.appendChild(spanText);

        const btnHapus = document.createElement('button');
        btnHapus.type = 'button';
        btnHapus.className = 'btn-hapus';
        btnHapus.textContent = 'Hapus';
        btnHapus.addEventListener('click', function(){
            hapusTodo(todo.id);
        });

        li.appendChild(divKiri);
        li.appendChild(btnHapus);
        todoList.appendChild(li);
    });
}

// 4. Fungsi CREATE: Tambah tugas baru 
todoForm.addEventListener('submit', function(event){
    event.preventDefault();
    const teks = todoInput.value.trim();

    if (!teks) return;

    const todoBaru = {
        id: Date.now(), // ID unik berbasis waktu saat ini
        teks: teks,
        selesai: false
    };

    todos.push(todoBaru);
    simpanKeStorage();
    renderTodos();

    todoInput.value = '';
    todoInput.focus();
});

// 5. Fungsi UPDATE: Ubah status selesai / belum selesai
function toggleSelesai(id) {
    todos = todos.map(function(todo){
        if (todo.id === id) {
            return { id: todo.id, teks: todo.teks, selesai: !todo.selesai };
        }
        return todo;
    });

    simpanKeStorage();
    renderTodos();
}

// 6. FungsI DELETE: Hapus tugas berdasarkan id
function hapusTodo(id) {
    todos = todos.filter(function(todo){
        return todo.id !== id;
    });

    simpanKeStorage();
    renderTodos();
}

// 7. Logika tombol filter
filterButtons.forEach(function(btn){
    btn.addEventListener('click', function() {
        filterButtons.forEach(function(b) {
            b.classList.remove('active');
        });
        btn.classList.add('active');
        filterAktif = btn.dataset.filter;
        renderTodos();
    });
});

// render awal saat halaman dibuka
renderTodos();