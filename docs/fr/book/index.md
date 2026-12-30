# Ceres

Ceres est l'interface utilisateur d'une application en Cesia : une seule API pour toutes les plateformes, une page
dessinée pixel par pixel par Ceres lui-même, ses données en direct depuis le serveur de l'application. Une page est une
fonction qui donne des widgets ; les données qui changent vivent dans des *signaux*, et une fonction donnée là où va un
widget est une *partie vivante*, relancée quand un signal qu'elle a lu change, et elle seule. Il n'y a pas de DOM
virtuel, et aucun travail tant que rien ne change.

Son allure simple est l'encre sur le papier : des bords d'un pixel, des lignes denses, des tableaux aux vrais bords, les
libellés à côté de leurs champs, chaque action un bouton ou une touche en vue, les nombres à droite, les erreurs en mots
simples à côté de ce qu'elles concernent. `web.Dark` et `web.Light` donnent à la place l'allure d'un outil pro, les
matériaux de l'éditeur d'Unreal Engine 5 sur toutes les plateformes, en trois densités : comme les pages d'une
application web sur le web, comme des panneaux ancrés dans une fenêtre.

![La page des factures du guide dans Chrome, compilée en WebAssembly : un formulaire, les factures impayées en direct depuis l'application, un graphique de la somme impayée par mois et un tableau de 100 000 factures.](../../book/images/invoices-webgl.png)

1. [Les bases](basics.md) : les choses les plus simples une à une : une page, un bouton, un champ, une liste, des
   lignes et des colonnes, une deuxième page, la même page dans un navigateur et dans une fenêtre, un test.
2. [Une liste de clients avec un formulaire, en direct depuis Cepheus](guide.md) : le tutoriel, du projet à son test.
3. [Widgets](widgets.md) : les signaux et les parties vivantes, puis chaque widget avec une page qui s'en sert ; et
   [un texte en segments](text.md), le corps d'un message, ses mots en gras, en italique, barrés ou en code.
4. [Éléments d'une application web](elements.md) : [une case à cocher et un interrupteur](checkbox.md),
   [des boutons radio](radio.md), [un curseur et une plage](slider.md), [une progression](progress.md),
   [une zone de texte](textarea.md), [un dialogue](dialog.md), [un menu](menu.md), [un popover](popover.md), [des cases parmi lesquelles choisir](cells.md), [un toast](toast.md),
   [une bulle d'aide](tooltip.md), [un arbre](tree.md), [un éditeur](editor.md),
   [une grille de données](grid.md), [un envoi de fichiers](upload.md), [une image](image.md),
   [une figure](figure.md), [des fichiers](files.md), [une couverture](cover.md), [une vidéo et un son](player.md), [un PDF](pdf.md), [un autre site](embed.md),
   [des textes à copier](selectable.md), [un champ de recherche](searchbox.md), [un sélecteur d'émoji](emoji.md), [des icônes à deux tons](icons.md) et [une conversation](chat.md), chacun sur sa page, depuis les
   touches, un doigt et un lecteur d'écran, en sombre et en clair.
5. [Formulaires](forms.md) : un seul jeu de règles pour la page et pour l'application.
6. [Données en direct](live.md) : affichages, actions et grands tableaux depuis le serveur de l'application, par
   `std/live`.
7. [Quand une partie échoue](errors.md) : une erreur reste dans sa partie de la page, une ligne discrète à sa place ; le
   reste vit.
8. [Ceres dans une page web](web.md) : une page compilée en WebAssembly, dans Chrome et Firefox, puis la page des
   factures en direct.
9. [Une mise en page d'outil de bureau](desk.md) : un dock de panneaux à onglets, un arbre, des détails, une console,
   une barre d'outils et une barre d'état ; ce que montre une application neuve ; le clavier ; les thèmes sombre et
   clair et leur contraste.
10. [Les pages d'une application web](pages.md) : une barre latérale des pages, chacune à son adresse, les détails dans
   un panneau, la palette de Ctrl+K, des puces, des lignes cochées, un tableau de bord de graphiques qui partagent un
   réticule, trois densités, un téléphone.
11. [Sous le capot : les back-ends](backends.md) : comment une page est dessinée, la liste de dessin et l'arbre de
    sémantique ; headless pour les tests, SDL3 dans une fenêtre, et le navigateur.
12. [Le page look](look.md) : le look de Celestial pour une page web, `web.PageDark` et `web.PageLight` avec
    `look = "page"` : ses tokens et ses rôles, ce que fait chaque widget dedans, une page de messagerie, et ses fonts
    avec leur budget.
13. [Ce qu'une page lit et garde sur l'appareil](device.md) : `page.Disk` lit les fichiers propres à Ceres, `page.Store`
    garde des textes sur l'appareil, avec `web.Keep` et `web.Kept` ; où est chacun, dans un navigateur, un test et une
    fenêtre.

La référence des paquets, chaque nom public avec ses paramètres, est sous [Référence](ref/index.html).
