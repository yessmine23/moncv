// Script pour le quiz
document.addEventListener('DOMContentLoaded', function() {
    var formulaire = document.getElementById('formulaire-quiz');
    
    if (formulaire) {
        formulaire.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Les bonnes réponses
            var bonnesReponses = {
                q1: 'a',   // Hyper Text Markup Language
                q2: 'b',   // <head>
                q3: 'a',   // <!-- Ceci est un commentaire -->
                q4: 'd',   // <a>
                q5: 'a',   // <img src="image.jpg">
                q6: 'b',   // <main>
                q7: 'b',   // <select>
                q8: 'd',   // <source>
                q9: 'c',   // <a href="mailto:adresse@domaine.com">
                q10: 'c',  // alt
                q11: 'a',  // <button> (also accepts c: <input type="button">)
                q12: 'c',  // <textarea>
                q13: 'b',  // <nav>
                q14: 'd',  // <input type="date">
                q15: 'd',  // <optgroup>
                q16: 'b',  // <hr>
                q17: 'a',  // <td>
                q18: 'b',  // <i>
                q19: 'b',  // <ol>
                q20: 'a'   // <legend>
            };
            
            var score = 0;
            var total = Object.keys(bonnesReponses).length;
            var details = [];
            
            // Vérifier chaque réponse
            for (var question in bonnesReponses) {
                var reponseUtilisateur = document.querySelector('input[name="' + question + '"]:checked');
                var bonneReponse = bonnesReponses[question];
                
                // Pour la question 11, accepter deux réponses possibles
                if (question === 'q11' && reponseUtilisateur && (reponseUtilisateur.value === 'a' || reponseUtilisateur.value === 'c')) {
                    score++;
                    details.push({
                        question: question,
                        correct: true,
                        reponse: bonneReponse
                    });
                } else if (reponseUtilisateur && reponseUtilisateur.value === bonneReponse) {
                    score++;
                    details.push({
                        question: question,
                        correct: true,
                        reponse: bonneReponse
                    });
                } else {
                    details.push({
                        question: question,
                        correct: false,
                        reponse: bonneReponse
                    });
                }
            }
            
            // Afficher le résultat
            var resultatDiv = document.getElementById('resultat-quiz');
            var html = '<h2>Résultat</h2>';
            html += '<p class="score">Votre score : ' + score + ' / ' + total + '</p>';
            html += '<h3>Réponses correctes :</h3>';
            html += '<ul class="liste-reponses">';
            
            var texteQuestions = {
                q1: 'HTML signifie Hyper Text Markup Language',
                q2: 'L\'élément &lt;head&gt; est utilisé pour définir l\'en-tête d\'une page HTML',
                q3: 'On insère un commentaire avec &lt;!-- Ceci est un commentaire --&gt;',
                q4: 'La balise &lt;a&gt; est utilisée pour définir un lien',
                q5: 'On insère une image avec &lt;img src="image.jpg"&gt;',
                q6: 'La balise &lt;main&gt; définit le contenu principal d\'une page',
                q7: 'La balise &lt;select&gt; crée une liste déroulante',
                q8: 'La balise &lt;source&gt; est utilisée pour ajouter du contenu audio',
                q9: 'On crée un lien email avec &lt;a href="mailto:adresse@domaine.com"&gt;',
                q10: 'L\'attribut alt spécifie un texte alternatif pour une image',
                q11: 'Les balises &lt;button&gt; ou &lt;input type="button"&gt; créent un bouton',
                q12: 'La balise &lt;textarea&gt; définit une zone de texte multi-lignes',
                q13: 'La balise &lt;nav&gt; définit une zone de navigation',
                q14: 'La balise &lt;input type="date"&gt; crée un champ de saisie de date',
                q15: 'La balise &lt;optgroup&gt; définit une plage d\'options prédéfinies',
                q16: 'La balise &lt;hr&gt; crée une ligne horizontale',
                q17: 'La balise &lt;td&gt; définit une cellule dans un tableau',
                q18: 'La balise &lt;i&gt; ajoute du contenu en italique',
                q19: 'La balise &lt;ol&gt; crée une liste ordonnée',
                q20: 'La balise &lt;legend&gt; définit une légende pour un &lt;fieldset&gt;'
            };
            
            for (var i = 0; i < details.length; i++) {
                var detail = details[i];
                var classe = detail.correct ? 'correcte' : 'incorrecte';
                html += '<li class="' + classe + '">' + texteQuestions[detail.question] + '</li>';
            }
            
            html += '</ul>';
            resultatDiv.innerHTML = html;
            resultatDiv.style.display = 'block';
        });
    }
});


document.addEventListener('DOMContentLoaded', () => {
    // 1️⃣ Injecter le header dans toutes les pages
    const headerHTML = `
    <header class="en-tete">
        <button class="menu-toggle" onclick="toggleMenu()">☰</button>
        <nav class="barre-navigation">
            <a href="index.html" class="lien-nav">Accueil</a>
            <a href="diplomes.html" class="lien-nav">Diplômes</a>
            <a href="competences.html" class="lien-nav">Compétences</a>
            <a href="stages.html" class="lien-nav">Stages</a>
            <a href="matieres.html" class="lien-nav">Matières</a>
            <a href="passions.html" class="lien-nav">Passions</a>
            <a href="quiz.html" class="lien-nav">Quiz</a>
            <a href="contact.html" class="lien-nav">Contact</a>
            <a href="temoignage.html" class="lien-nav">Témoignage</a>
            <a href="documents/CV_Yessmine_Kammoun.pdf" class="bouton-cv" download>Télécharger CV</a>
        </nav>
    </header>
    `;

    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    // 2️⃣ Détecter la page actuelle et mettre le menu en surbrillance
    const currentPage = window.location.pathname.split("/").pop();
    const links = document.querySelectorAll('.barre-navigation .lien-nav');
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.id = 'menu_actuel';
        }
    });
});

// 3️⃣ Fonction pour le menu mobile
function toggleMenu() {
    const menu = document.querySelector('.barre-navigation');
    if (menu) menu.classList.toggle('active');
}

// 4️⃣ Fermer le menu mobile lorsqu’on clique sur un lien (optionnel)
document.addEventListener('click', (e) => {
    const menu = document.querySelector('.barre-navigation');
    if (menu.classList.contains('active') && e.target.classList.contains('lien-nav')) {
        menu.classList.remove('active');
    }
});
