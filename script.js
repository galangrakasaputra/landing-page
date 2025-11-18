
    function toggleDivisionCard(cardId) {
        const currentCard = document.getElementById(cardId);
        const currentArrow = currentCard.querySelector('.division-card-arrow i');
        const hiddenContent = currentCard.querySelector('.hidden-content');

        // Tutup semua kartu lain
        document.querySelectorAll('.division-card.expanded').forEach(card => {
            if (card.id !== cardId) {
                card.classList.remove('expanded');
                card.querySelector('.division-card-arrow i').classList.remove('fa-arrow-down-left'); // Ubah ikon kembali
                card.querySelector('.division-card-arrow i').classList.add('fa-arrow-up-right');
            }
        });

        // Toggle kelas 'expanded' pada kartu yang diklik
        currentCard.classList.toggle('expanded');

        // Ubah ikon panah
        if (currentCard.classList.contains('expanded')) {
            currentArrow.classList.remove('fa-arrow-up-right');
            currentArrow.classList.add('fa-arrow-down-left'); // Ubah ke panah ke bawah/kiri
        } else {
            currentArrow.classList.remove('fa-arrow-down-left');
            currentArrow.classList.add('fa-arrow-up-right'); // Ubah ke panah ke atas/kanan
        }
    }