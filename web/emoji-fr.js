// emoji-fr.js: the emoji of web.Emojis("fr") and web.EmojiButton(..., lang = "fr"): 1914 emoji, with their names and
// keywords in French, from emojibase-data 18.0.0 (https://github.com/milesj/emojibase, https://www.npmjs.com/package/emojibase-data,
// MIT), whose names and keywords come from Unicode CLDR (https://cldr.unicode.org, Unicode License v3); both licences below. tools/emoji.sh
// writes this file, without the components and the emoji after Emoji 17.0. web/plus.js imports it the first
// time a page asks for its emoji (a page that never asks fetches nothing of it); the headless and SDL back-ends read it
// from disk. Data is a line for each: a group's name, or an emoji, its name, its keywords between |, and how old it is
// (0 for Emoji 1.0 and before, 1 to 5.0, 2 to 12.1, 3 to 15.1, 4 after), and the places of its letters that take a
// tone of skin, if any, as 1 or 1,4, between tabs.
//
// The names and keywords are those of Unicode CLDR, under this licence:
//
// UNICODE LICENSE V3
//
// COPYRIGHT AND PERMISSION NOTICE
//
// Copyright © 1991-2026 Unicode, Inc.
//
// NOTICE TO USER: Carefully read the following legal agreement. BY
// DOWNLOADING, INSTALLING, COPYING OR OTHERWISE USING DATA FILES, AND/OR
// SOFTWARE, YOU UNEQUIVOCALLY ACCEPT, AND AGREE TO BE BOUND BY, ALL OF THE
// TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT
// DOWNLOAD, INSTALL, COPY, DISTRIBUTE OR USE THE DATA FILES OR SOFTWARE.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of data files and any associated documentation (the "Data Files") or
// software and any associated documentation (the "Software") to deal in the
// Data Files or Software without restriction, including without limitation
// the rights to use, copy, modify, merge, publish, distribute, and/or sell
// copies of the Data Files or Software, and to permit persons to whom the
// Data Files or Software are furnished to do so, provided that either (a)
// this copyright and permission notice appear with all copies of the Data
// Files or Software, or (b) this copyright and permission notice appear in
// associated Documentation.
//
// THE DATA FILES AND SOFTWARE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY
// KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF
// THIRD PARTY RIGHTS.
//
// IN NO EVENT SHALL THE COPYRIGHT HOLDER OR HOLDERS INCLUDED IN THIS NOTICE
// BE LIABLE FOR ANY CLAIM, OR ANY SPECIAL INDIRECT OR CONSEQUENTIAL DAMAGES,
// OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
// WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
// ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE DATA
// FILES OR SOFTWARE.
//
// Except as contained in this notice, the name of a copyright holder shall
// not be used in advertising or otherwise to promote the sale, use or other
// dealings in these Data Files or Software without prior written
// authorization of the copyright holder.
//
// The code and the list of emojibase-data are under this one:
//
// MIT License
//
// Copyright (c) 2017-2019 Miles Johnson
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
export const Data = `smileys
😀	visage rieur	content|dents|grand sourire|heureux|joyeux|rire|sourire|super|visage très souriant|émoticône	0
😃	visage souriant avec de grands yeux	content|dents|formidable|grand sourire|heureux|sourire|super|visage très souriant avec la bouche ouverte|émoticône	0
😄	visage très souriant aux yeux rieurs	content|grand sourire|heureux|joyeux|lol|mdr|rire|sourire|sourire mignon|visage avec la bouche ouverte et les yeux souriants|émoticône	0
😁	visage souriant aux yeux rieurs	content|dents|grand sourire|heureux|sourire|sourire de toutes ses dents|super|visage souriant avec yeux souriants|yeux souriants|émoticône	0
😆	visage souriant avec yeux plissés	ahah|bouche|content|lol|mdr|rire|sourire|visage souriant avec bouche ouverte et yeux fermés|émoticône	0
😅	visage souriant avec une goutte de sueur	excité|froid|sourire|sourire nerveux|stressé|sueurs froides|émoticône	0
🤣	se rouler par terre de rire	content|drôle|hilare|joyeux|larmes|lol|mdr|pleurer de rire|rire aux larmes|se rouler par terre|se tordre de rire|visage|visage qui rit aux larmes|émoticône	1
😂	visage riant aux larmes	content|heureux|joie|lol|mdr|pleurer de joie|pleurer de rire|rire aux larmes|sourire|émoticône	0
🙂	visage avec un léger sourire	content|heureux|léger sourire|visage souriant|émoticône	0
🙃	tête à l’envers	incroyable|renversée|visage|émoticône	0
🫠	visage qui fond	disparaître|fondre|gêne|liquide|liquéfié|sarcasme|se dissoudre	3
😉	visage faisant un clin d’œil	blague|clin d’œil|flirter|plaisanter|sexy|émoticône	0
😊	visage souriant avec yeux rieurs	content|heureux|rougir|satisfait|sourire|visage qui rougit|visage souriant avec yeux souriants|émoticône|œil	0
😇	visage souriant avec auréole	Bible|ange|angélique|béni|heureux|innocent|paix|sourire|spirituel|émoticône	0
🥰	visage souriant avec cœurs	Je t’aime|adorer|aimer|amour|béguin|coeur|j’adore|smiley avec 3 coeurs|sourire	2
😍	visage souriant avec yeux en forme de cœur	amour|amoureux|romantique|sourire|émoticône|œil	0
🤩	visage avec des étoiles à la place des yeux	grand sourire|heureux|pressé|surexcité|tête avec étoiles|wow|étoile|étoiles dans les yeux	1
😘	visage envoyant un bisou	amour|baiser|bise|bisou et cœur|bonjour|bonne nuit|cœur|embrasser|je t’aime|visage qui fait une bise avec un cœur|émoticône	0
😗	visage faisant un bisou	amour|baiser|bise|embrasser|je t’aime|petit bisou|visage qui fait une bise|émoticône	0
☺️	visage souriant	content|décontracté|détendu|heureux|sourire|visage souriant avec les yeux fermés|émoticône	0
😚	visage faisant un bisou avec les yeux fermés	baiser|bise|bisou les yeux fermés|embrasser|rougir|visage qui fait une bise avec les yeux fermés|visage rougissant|yeux fermés|émoticône	0
😙	visage aux yeux rieurs faisant un bisou	amour|baiser|bise|embrasser|gros bisou|je t’aime|sourire|visage aux yeux souriants qui fait une bise|yeux fermés|émoticône	0
🥲	visage souriant avec une larme	fier|heureux|reconnaissant|smiley|soulagé|touché|ému	3
😋	miam	bon|content|délicieux|faim|heureux|langue|manger|savourer|sourire|visage souriant qui tire la langue|émoticône	0
😛	visage qui tire la langue	cool|génial|super|émoticône	0
😜	visage qui tire la langue et fait un clin d’œil	amusant|blague|clin d’œil|fou|loufoque|marrant|rigolo|émoticône|œil	0
🤪	tête de fou	grand|large|oeil|petit|tête folle|yeux|yeux fous|œil	1
😝	visage qui tire la langue les yeux plissés	dégoûtant|goût|horrible|omd|on ne vit qu’une fois|peu importe|visage qui tire la langue et ferme les yeux|yeux fermés|émoticône|œil	0
🤑	argent dans les yeux et la bouche	dollars|émoticône	0
🤗	visage qui fait un câlin	gentil|mains|émoticône	0
🤭	visage avec une main sur la bouche	malin|oops|oups|rigole|secret|surprise|visage avec main devant la bouche	1
🫢	visage avec yeux ouverts et main sur la bouche	choqué|embarrassé|gêné|impressionné|stupéfait|surpris|étonné	3
🫣	visage qui regarde entre ses doigts	captivé|effrayé|fasciné|jeter un coup d’œil|regarder fixement|se cacher|timide	3
🤫	visage avec un doigt sur la bouche	chut|pas un bruit|silence|tête qui dit chut	1
🤔	visage en pleine réflexion	hum|méditer|penser|réfléchir|émoticône	0
🫡	visage qui fait un salut militaire	OK|armée|bonne chance|compris|oui|respect	3
🤐	visage avec bouche fermeture éclair	bouche cousue|fermeture éclair|motus|se taire|secret|visage avec bouche cousue|émoticône	0
🤨	visage avec les sourcils relevés	euh|hein|incrédule|méfiant|pas vrai|quoi|sceptique|surprise|tête avec sourcil levé	1
😐	visage neutre	gêné|ni chaud ni froid|pas drôle|peu importe|rester de marbre|sans commentaires|sans rire|visage sans expression|émoticône	0
😑	visage sans expression	inexpressif|mécontent|neutre|peu importe|sans expression|émoticône	0
😶	visage sans bouche	muet|ne rien dire|neutre|sans commentaires|sans expression|sans voix|se taire|secret|silence|sourdine|émoticône	0
🫥	visage en pointillés	disparaître|déprimé|introverti|invisible|se cacher	3
😶‍🌫️	visage dans les nuages	brouillard|dans les nuages|distrait|visage dans le brouillard	3
😏	visage avec un sourire malin	arrogant|charmeur|ricaner|rusé|sourire suffisant|suspicieux|séducteur|visage avec un sourire suffisant|émoticône	0
😒	visage blasé	bizarre|fâché|jaloux|pas content|peu importe|visage qui s’ennuie|émoticône|énervé	0
🙄	visage roulant des yeux	agacé|excédé|incrédulité|roulement|visage qui lève les yeux au ciel|visage qui roule des yeux|émoticône	0
😬	visage grimaçant	dents|grimace|gêné|rien|sourire|émoticône	0
😮‍💨	visage expirant	chuchoter|découragé|déçu|expiration|exténué|fatigué|siffler|souffler|soulagement|soupir|sursaut	3
🤥	visage de menteur	mensonge|pinocchio|visage dont le nez s’allonge|émoticône	1
🫨	visage secoué	choc|fou|omg|ouah|panique|surprenant|tremblement|tremblement de terre|vibration|étourdi	3
🙂‍↔️	tête secouée horizontalement	non|secouer	3
🙂‍↕️	tête secouée verticalement	hochement de tête|oui	3
😌	visage soulagé	calme|soulagement|sérénité|zen|émoticône	0
😔	visage pensif	abattu|déçu|horrible|mort|perdu|triste|émoticône	0
😪	visage endormi	fatigué|larme|pleurer|sommeil|triste|émoticône	0
🤤	visage qui bave	baver|délicieux|mmh|émoticône	1
😴	visage somnolent	bonne nuit|coucher|dormir|endormi|fatigué|sieste|sommeil|zzz|émoticône	0
🫩	visage avec des valises sous les yeux	ensommeilé|fatigué|sommeil|épuisé	4
😷	visage avec masque	bactéries|dentiste|docteur|germes|malade|masque chirurgical|médecin|rhume|émoticône	0
🤒	visage avec thermomètre	indisposé|malade	0
🤕	visage avec bandage autour de la tête	aïe|blessure|bobo|pansement|tête avec un bandage|émoticône	0
🤢	visage nauséeux	dégoûtant|malade|nausée|visage vert qui a la nausée|vomir|écœuré|émoticône	1
🤮	visage qui vomit	gerbe|gerber|malade|tête qui vomit|vomi|vomissure	1
🤧	visage qui éternue	atchoum|fièvre|grippe|malade|mouchoir|rhume|se moucher|à tes souhaits|émoticône|éternuement|éternuer	1
🥵	visage rouge et chaud	chaleur|coup de chaleur|coup de chaud|fièvre|sue|suer|toute rouge|transpiration|trop chaud|visage tout rouge	2
🥶	visage bleu et froid	gel|gelure|gelé|glacial|glacé|glaçon|visage bleu|ça caille	2
🥴	visage éméché	bouche ondulée|bourré|bourrée|dans les vapes|hébété|pas clair|pompette|rond|saoul|souler|tête qui tourne	2
😵	visage étourdi	fatigué|malade|mort|tournis|visage avec le tournis|émoticône	0
😵‍💫	visage aux yeux en spirales	confusion|hagard|malade|nausée|ouh la la|tête qui tourne|étourdi	3
🤯	tête qui explose	choc|choqué|surpris|surprise|tête choquée	1
🤠	visage avec chapeau de cowboy		1
🥳	visage festif	anniversaire|chapeau pointu|célébration|fête|heureux|hourra|joyeux anniversaire|sifflet|visage de fête|youpi|émoticône	2
🥸	visage déguisé	déguisement|espion|faux nez|grimer|incognito|lunettes|moustache|postiche|smiley|sourcils ébouriffés	3
😎	visage avec lunettes de soleil	cool|lunettes de soleil|posé|tranquille	0
🤓	visage de geek	doué|futé|idiot|intelligent|lunettes|personne|premier de la classe|ringard|surdoué|tronche	0
🧐	visage avec un monocle	classe|collet monté|fortune|riche|tête avec monocle|vieux jeu	1
😕	visage confus	désolé|ennuyé|je ne sais pas|triste|émoticône	0
🫤	visage avec bouche en diagonale	bof|confus|déçu|euh|frustration|incertain|sceptique	3
😟	visage inquiet	anxieux|préoccupé|stressé|surpris|triste|émoticône	0
🙁	visage légèrement mécontent	triste|émoticône	0
☹️	visage mécontent	malheureux|triste|émoticône	0
😮	visage avec bouche ouverte	bouche bée|bouche ouverte|choqué|incroyable|omd|oubli|surpris|visage avec la bouche ouverte|visage étonné|émoticône|épaté	0
😯	visage ébahi	incroyable|omd|sans voix|stupeur|stupéfait|surpris|visage sans voix|visage à la bouche ouverte|émoticône	0
😲	visage stupéfait	choc|choqué|impossible|incroyable|omd|émoticône|étonné	0
😳	visage qui rougit	chaud|comment|gêné|impressionné|incroyable|incrédule|quoi|rouge|ébahi|émoticône|étonné	0
🫪	visage déformé	anxiété|bouffi|choc|gonflé|panique|surprise|vulnérabilité	4
🥺	visage implorant	embarrassé|excuse|gros yeux|pardon|pitié|supplication|supplie|s’il te plaît|yeux de chiens battus	2
🥹	visage retenant ses larmes	admiration|fierté|gratitude|larmes de joie|pleurs|retenir ses larmes|triste|ému	3
😦	visage mécontent avec bouche ouverte	déçu|effrayé|peur|pris au dépourvu|surpris|visage déçu avec bouche ouverte|émoticône	0
😧	visage angoissé	angoisse|comment|hein|mécontent|oubli|peur|quoi|stressé|surpris|terrifié|émoticône	0
😨	visage effrayé	anxieux|apeuré|blême|inquiet|peur|terrifié|émoticône	0
😰	visage anxieux avec goutte de sueur	aah|bleu|bouche bée|effrayé|froid|mince|nerveux|peur bleue|sueurs froides|terrifié|visage en sueur bouche ouverte|émoticône	0
😥	visage triste mais soulagé	déçu|ouf|pfiou|sueur|visage déçu mais soulagé|émoticône	0
😢	visage qui pleure	horrible|larme|larmes|malheureux|pleurer|triste|émoticône	0
😭	visage qui pleure à chaudes larmes	larme|malheureux|pleurer|pleurs|sangloter|triste|émoticône	0
😱	visage qui hurle de peur	Munch|choqué|cri|effrayé|omd|surpris|terreur	0
😖	visage déconcerté	confus|frustré|fâché|irrité|triste|yeux fermés|émoticône	0
😣	visage persévérant	concentré|mal de tête|migraine|émoticône	0
😞	visage déçu	abattu|affreux|découragé|malheureux|tort|triste|émoticône	0
😓	visage démoralisé avec goutte de sueur	froide|mal de tête|migraine|mince|ouf|peur|triste|visage et sueurs froides|émoticône	0
😩	visage épuisé	faim|fatigué|mécontent|non|pleurer|sommeil|triste|visage las|échec|émoticône	0
😫	visage fatigué	contrarié|fatigue|mécontent|triste|émoticône	0
🥱	visage bâillant	bâille|bâiller|dormir|ennui|fatigant|fatigue|sieste|émoticône	2
😤	visage avec fumée sortant des narines	colère|fâché|mécontent|triomphe|victoire|émoticône|énervé	0
😡	visage boudeur	colère|exaspéré|furieux|fâché|mécontent|rageur|rouge|rouge de colère|sourcils froncés|émoticône|énervé	0
😠	visage en colère	exaspéré|frustré|fâché|mécontent|rageur|sourcils froncés|émoticône	0
🤬	visage avec des symboles dans la bouche	censuré|colère|gros mots|insulter|insultes|jurer|juron|tête avec des symboles sur la bouche	1
😈	visage souriant avec des cornes	fantastique|fâché|sourire|émoticône	0
👿	visage en colère avec des cornes	diable|diablotin|démon|fantastique|malicieux|mauvais|émoticône	0
💀	crâne	corps|dead|fantastique|je suis mort|mort|squelette|tête de mort|visage|yolo	0
☠️	tête de mort	crâne|os	0
💩	tas de crotte	BD|bande dessinée|caca|dessin|excrément|odeur|popo|puer|sentir mauvais|visage	0
🤡	visage de clown	maquillage|émoticône	1
👹	ogre	créature|effrayant|fantastique|japonais|masque|monstre	0
👺	monstre japonais	colère|créature|fantastique|farfadet|masque|méchant	0
👻	fantôme	Halloween|blague|bouh|créature|effrayant|fantastique|hanter|monstre|peur|visage|visage de fantôme	0
👽	alien	créature|espace|extraterrestre|monstre|ovni|science-fiction|visage|émoticône	0
👾	monstre de l’espace	alien|créature|envahisseur|espace|extraterrestre|fantastique|jeu vidéo|ovni|pixels	0
🤖	robot	androïde|automate|machine|monstre|visage|visage de robot	0
😺	chat qui sourit	animal|bouche ouverte|sourire|visage	0
😸	chat qui sourit avec des yeux rieurs	animal|chat avec un grand sourire|sourire|visage|yeux rieurs|yeux souriants	0
😹	chat qui pleure de joie	animal|chat qui rit aux larmes|larmes|lol|mdr|pleurer de rire|rire|rire aux larmes	0
😻	chat souriant aux yeux en cœurs	amour|amoureux|chat souriant avec des coeurs dans les yeux|coeurs|coeurs dans les yeux|cœur|sourire	0
😼	chat avec sourire en coin	animal|ironique|narquois|sourire en coin|sourire narquois|tête de chat|visage	0
😽	chat qui fait un bisou	animal|baiser|bise|chat qui embrasse|chat qui fait une bise avec les yeux fermés|embrasser|tête de chat	0
🙀	chat fatigué	animal|fatigue|inquiet|oh|surpris|tête de chat avec la bouche ouverte|visage	0
😿	chat qui pleure	animal|larme|pleurer|triste|tête de chat|visage	0
😾	chat qui boude	animal|bouder|chat en colère|colère|désaccord|ennui|tête de chat|visage	0
🙈	singe ne rien voir	animal|caché|effrayé|embarras|geste|gêne|interdit|ne pas voir|non|omd|oubli|peur|rien vu rien entendu|secret|visage|yeux	0
🙉	singe ne rien entendre	animal|geste|interdit|ne pas entendre|non|oreilles|rien vu rien entendu|secret|sourd|visage|écouter	0
🙊	singe ne rien dire	animal|bouche cousue|chut|geste|interdit|motus|muet|non|parler|se taire|secret|silence|visage	0
💌	lettre d’amour	Saint-Valentin|amour|cœur	0
💘	cœur et flèche	Cupidon|amour|coeur transpercé|sentiment	0
💝	cœur avec ruban	Saint-Valentin|amour|anniversaire|sentiment	0
💖	cœur étincelant	amour|sentiment|étincelles	0
💗	cœur grandissant	amour|cœur battant|cœur qui bat|pulsations|sentiment	0
💓	cœur battant	amour|cardio|cœur qui bat|pulsations|sentiment	0
💞	cœurs qui tournent	amour|anniversaire|deux cœurs|sentiment|tourbillon	0
💕	deux cœurs	amour|anniversaire|deux cœurs roses|petits cœurs|rendez-vous|sentiment	0
💟	décoration avec cœur	amour|cœur blanc|cœur décoré|cœur violet|sentiment	0
❣️	cœur point d’exclamation	amour|exclamation|ponctuation	0
💔	cœur brisé	amour|malheureux|sentiment|séparé|triste	0
❤️‍🔥	cœur enflammé	amour|désir|feu|passion	3
❤️‍🩹	cœur avec bandages	réconforter|réparer|soigner	3
❤️	cœur rouge	amour|sentiment	0
🩷	cœur rose	143|adorable|aimer|amour|jtm|mignon|émotion	3
🧡	cœur orange	coeur orange	1
💛	cœur jaune	amour|sentiment	0
💚	cœur vert	amour|sentiment	0
💙	cœur bleu	amour|sentiment	0
🩵	cœur bleu clair	143|aimer|amour|bleu ciel|bleu clair|cyan|jtm|mignon|spécial|émotion	3
💜	cœur violet	amour|sentiment	0
🤎	cœur marron	brun	2
🖤	cœur noir		1
🩶	cœur gris	143|amour|ardoise|argent|argenté|jtm|spécial|émotion	3
🤍	cœur blanc		2
💋	trace de rouge à lèvres	baiser|bise|bisou|bouche|embrasser|rendez-vous|sexy	0
💯	cent points	100|score	0
💢	symbole de colère	BD|bande dessinée|dessin|furieux	0
🫯	nuage de colère	bagarre|combat|discussion|dispute|désaccord|grabuge|lutte	4
💥	explosion	BD|bande dessinée|bombe|boum|collision|détonation|étincelles	0
💫	étourdissement	BD|bande dessinée|tournis|voir des étoiles|étincelles|étoile|étoile filante	0
💦	gouttes de sueur	BD|bande dessinée|eau|effort|entraînement|éclabousser|éclaboussures	0
💨	décamper	BD|bande dessinée|déguerpir|détaler|filer|fumée|nuage|partir en courant|pet|vent|vite	0
🕳️	trou		0
💬	bulle de parole	BD|SMS|bande dessinée|dialogue|message|écrire	0
👁️‍🗨️	œil dans une bulle de BD	bande dessinée|bulle de BD|témoin|voir	1
🗨️	bulle de parole gauche	bulle à gauche|dialogue	1
🗯️	bulle colère droite	BD|bande dessinée|crier|hurler	0
💭	bulle de pensée	BD|bande dessinée|idée|imaginer|inventer|invention|penser|rêve|rêver	0
💤	endormi	BD|bande dessinée|bonne nuit|dormir|fatigué|ronfler|zzz	0
people
👋	signe de la main	au revoir|bonjour|bye|coucou|hello|il y a quelqu’un ?|main qui salue|salut|à bientôt|à plus tard	0	1
🤚	dos de main levée		1	1
🖐️	main levée doigts écartés	paume|stop	0	1
✋	main levée	feuille|paume de la main|stop|tope là	0	1
🖖	salut vulcain	Spock|Star Trek|doigts|main	0	1
🫱	main vers la droite	serrer la main|tenir la main|vers la droite	3	1
🫲	main vers la gauche	serrer la main|tenir la main|vers la gauche	3	1
🫳	main paume vers le bas	chasser|choisir|faire partir|laisser tomber|ouste|rejeter	3	1
🫴	main paume vers le haut	appeler de la main|attirer|faire venir|offre	3	1
🫷	main qui pousse vers la gauche	arrêter|attendre|bloquer|halte|high five|pousser|refuser|stop|tape m’en cinq|top là	3	1
🫸	main qui pousse vers la droite	arrêter|attendre|bloquer|halte|high five|pousser|refuser|stop|tape m’en cinq|top là	3	1
👌	ok	compris|d’accord|geste|main|nickel|parfait|super|tout va bien	0	1
🤌	bout des doigts joints	agacement|argumentation|geste|interrogation|main|parler avec les mains|patience|silence !	3	1
🤏	pouce et index rapprochés	petit|petite|petite quantité|petite somme|peu|un peu|à deux doigts	2	1
✌️	V de la victoire	ciseaux|doigts|main|paix et amour|peace and love	0	1
🤞	doigts croisés	bonne chance|chance|main	1	1
🫰	main avec index et pouce croisés	amour|argent|cher|claquer des doigts|cœur	3	1
🤟	signe je t’aime	ILY|amour|geste pour je t’aime|je t’aime|main|trois doigts	1	1
🤘	cornes avec les doigts	cornes du diable|main|rock|rock’n roll|yeah	0	1
🤙	signe appel téléphonique avec les doigts	main|téléphone	1	1
👈	main avec index pointant à gauche	doigt|index pointé vers la gauche	0	1
👉	main avec index pointant à droite	doigt|index pointé vers la droite	0	1
👆	main avec index pointant vers le haut	doigt|index vers le haut|montrer	0	1
🖕	doigt d’honneur	main|majeur	0	1
👇	main avec index pointant vers le bas	doigt|index vers le bas|montrer	0	1
☝️	index pointant vers le haut	doigt|index pointé vers le haut|main|moi	0	1
🫵	index pointant vers l’utilisateur	pointer|toi	3	1
👍	pouce vers le haut	+1|OK|bien|compris|d’accord|génial|oui|super	0	1
👎	pouce vers le bas	main|mauvais|non|nul|pouce baissé	0	1
✊	poing levé	main|pierre|poing serré|solidarité	0	1
👊	poing de face	absolument|battre|boum|correct|coup de poing|d’accord|main|mon pote|serrer	0	1
🤛	poing à gauche	fistbump|main	1	1
🤜	poing à droite	main	1	1
👏	applaudissements	bien joué|bon travail|bravo|formidable|félicitations|geste|mains|mains qui applaudissent|super	0	1
🙌	mains levées	air|geste|hourra|mains en l’air|youpi	0	1
🫶	mains qui forment un cœur	amour	3	1
👐	mains ouvertes	main|mains écartées|ouvert	0	1
🤲	paume contre paume doigts vers le haut	espérer|mains|paumes des mains ensemble|prier|prière	1	1
🤝	poignée de main	d’accord|mains|marché conclu|présentation|rencontre|serrer la main	1	1
🙏	mains en prière	demander|félicitations|mains l’une contre l’autre|merci|prier|salut|se taper dans la main|s’il te plaît|s’il vous plaît|tope là	0	1
✍️	main qui écrit	écrire	0	1
💅	vernis à ongles	cosmétiques|manucure|maquillage|peu importe|s’ennuyer	0	1
🤳	selfie	appareil photo|photo|téléphone	1	1
💪	biceps contracté	BD|bande dessinée|bodybuilding|corps|culturisme|entraînement|exercice|force|haltérophilie|muscle|muscles|soulever	0	1
🦾	bras mécanique	accessibilité|bras robot|handicap|prothèse|prothèse de bras	2
🦿	jambe mécanique	accessibilité|handicap|jambe artificielle|jambe robot|prothèse|prothèse de jambe	2
🦵	jambe	coup de pied|cuisse|genou|genou fléchi|genoux|membre|pied	2	1
🦶	pied	cheville|coup de pied|pas lourd	2	1
👂	oreille	corps|entendre|ouïe|son|écouter	0	1
🦻	oreille appareillée	accessibilité|handicap|malentendant|prothèse auditive|sonotone|sourd|surdité	2	1
👃	nez	corps|narines|odeur|sentir	0	1
🧠	cerveau	intelligent|intelligente	1
🫀	cœur	anatomie|battement de coeur|battements|cardiologie|organe|pouls|pulsation	3
🫁	poumons	anatomie|expiration|inspiration|organe|respiration|respirer|souffle	3
🦷	dent	carie|dentiste|émail diamant	2
🦴	os	chien|halloween|squelette	2
👀	yeux	chercher|corps|coup d’œil|regarder|visage|voir|œil	0
👁️	œil	corps	0
👅	langue	corps|lécher	0
👄	bouche	baiser|beauté|bise|bisou|corps|embrasser|lèvres|rouge à lèvres	0
🫦	lèvres qui se mordent	anxieux|flirt|inquiet|lèvre mordue|mal à l’aise|nerveux	3
👶	bébé	enceinte|enfant|nouveau-né|petit|émoticône	0	1
🧒	enfant	genre neutre|jeune|non-genré	1	1
👦	garçon	enfant|jeune|personne|émoticône	0	1
👧	fille	couettes|enfant|grands yeux|jeune|nattes|personne|petite fille|tresses|vierge|visage|zodiaque|émoticône	0	1
🧑	adulte	genre neutre|non-genré	1	1
👱	personne blonde	blond|cheveux|garçon|homme|humain|tête|visage	0	1
👨	homme	ami|garçon|personne|petit ami|pote	0	1
🧔	personne barbue	barbe|barbu|personne avec une barbe	1	1
🧔‍♂️	homme barbu	barbe	3	1
🧔‍♀️	femme barbue	barbe	3	1
👨‍🦰	homme : cheveux roux	ami|cheveux roux|garçon|personne|petit ami|pote	2	1
👨‍🦱	homme : cheveux bouclés	ami|cheveux bouclés|garçon|personne|petit ami|pote	2	1
👨‍🦳	homme : cheveux blancs	ami|cheveux blancs|garçon|personne|petit ami|pote	2	1
👨‍🦲	homme : chauve	ami|garçon|personne|petit ami|pote	2	1
👩	femme	blonde|coupe de cheveux|personne	0	1
👩‍🦰	femme : cheveux roux	blonde|cheveux roux|coupe de cheveux|personne	2	1
🧑‍🦰	adulte : cheveux roux	cheveux roux|genre neutre|non-genré	2	1
👩‍🦱	femme : cheveux bouclés	blonde|cheveux bouclés|coupe de cheveux|personne	2	1
🧑‍🦱	adulte : cheveux bouclés	cheveux bouclés|genre neutre|non-genré	2	1
👩‍🦳	femme : cheveux blancs	blonde|cheveux blancs|coupe de cheveux|personne	2	1
🧑‍🦳	adulte : cheveux blancs	cheveux blancs|genre neutre|non-genré	2	1
👩‍🦲	femme : chauve	blonde|coupe de cheveux|personne	2	1
🧑‍🦲	adulte : chauve	genre neutre|non-genré	2	1
👱‍♀️	femme blonde	cheveux|personne	1	1
👱‍♂️	homme blond	cheveux	1	1
🧓	personne âgée	adulte|genre neutre|non-genré|âgé	1	1
👴	homme âgé	chauve|grand-père|papi|personne|personne âgée|sage|vieux monsieur|émoticône	0	1
👵	femme âgée	blonde|dame|grand-mère|mamie|personne|sage|émoticône	0	1
🙍	personne fronçant les sourcils	contrariée|déçue|embêtée|femme|froncer|geste|gênée|mécontente|pas contente|triste	0	1
🙍‍♂️	homme fronçant les sourcils	froncement|geste|homme mécontent|homme renfrogné	1	1
🙍‍♀️	femme fronçant les sourcils	froncement|geste	1	1
🙎	personne qui boude	bouder|déçue|expression|faire la tête|femme|froncer les sourcils|fâchée|geste|inquiète|moue|énervée	0	1
🙎‍♂️	homme qui boude	bouder|faire la moue|geste|moue	1	1
🙎‍♀️	femme qui boude	geste	1	1
🙅	personne faisant un geste d’interdiction	aucune chance|bloquer|femme|impossible|interdit|main|niet|non|pas possible|stop	0	1
🙅‍♂️	homme faisant un geste d’interdiction	interdit|main|non	1	1
🙅‍♀️	femme faisant un geste d’interdiction	interdit|main	1	1
🙆	personne faisant un geste d’acceptation	OK|danser|d’accord|exercice|femme|grandir|lever les bras|main	0	1
🙆‍♂️	homme faisant un geste d’acceptation	d’accord|homme faisant un geste d’accord|main|ok	1	1
🙆‍♀️	femme faisant un geste d’acceptation	geste d’accord|main|ok	1	1
💁	personne paume vers le haut	aide|diva|femme|information|insouciante|main|peu importe|potins|prétentieuse|sarcastique|sophistiqué	0	1
💁‍♂️	homme paume vers le haut	aide|apporter|diva|homme avec paume vers le haut|informations|insolent|main|paume vers le haut|peu importe|potins|sarcastique	1	1
💁‍♀️	femme paume vers le haut	paume vers le haut	1	1
🙋	personne qui lève la main	compte sur moi|content|femme qui lève la main|geste|ici|je sais|levée|moi|participer|présente	0	1
🙋‍♂️	homme qui lève la main	geste|je sais|main levée|moi|personne qui lève la main|répondre	1	1
🙋‍♀️	femme qui lève la main	geste|main levée	1	1
🧏	personne sourde	accessibilité|entendre|malentendant|oreille|sourd|surdité	2	1
🧏‍♂️	homme sourd	accessibilité|entendre|malentendant|oreille	2	1
🧏‍♀️	femme sourde	accessibilité|entendre|malentendant|oreille|sourd	2	1
🙇	personne qui s’incline	OK|confus|désolé|excuses|geste|gronder|incliné|j’ai compris|pardon|personne inclinée	0	1
🙇‍♂️	homme qui s’incline	désolé|geste|incliné	1	1
🙇‍♀️	femme qui s’incline	désolée|excuses|femme qui se prosterne|geste|inclinée|méditation|méditer	1	1
🤦	personne avec la paume sur le visage	drame|exaspération|femme avec paume sur visage|geste|incroyable|incrédulité|j’en peux plus|main|pas possible|paume de main	1	1
🤦‍♂️	homme avec la paume sur le visage	encore|exaspération|incroyable|incrédulité|main sur le visage|oh non|oubli|personne	1	1
🤦‍♀️	femme avec la paume sur le visage	encore|exaspération|incroyable|incrédulité|j’y crois pas|main sur le visage|oh non|oubli|personne	1	1
🤷	personne qui hausse les épaules	aucune idée|c’est comme ça|doute|femme qui hausse les épaules|haussement d’épaules|ignorance|indifférence|je ne sais pas|peut-être|que faire|qui sait	1	1
🤷‍♂️	homme qui hausse les épaules	aucune idée|doute|haussement|haussement d’épaules|ignorance|indifférence|pas moi|personne|rien vu|sais pas	1	1
🤷‍♀️	femme qui hausse les épaules	aucune idée|doute|haussement|haussement d’épaules|ignorance|indifférence|je sais pas|pas moi|personne|rien vu	1	1
🧑‍⚕️	professionnel de la santé (tous genres)	docteur|infirmier|médecin|thérapeute	2	1
👨‍⚕️	professionnel de la santé	docteur|homme|homme profession médicale|infirmier|médecin|métier|profession médicale	1	1
👩‍⚕️	professionnelle de la santé	docteur|docteure|femme|femme profession médicale|infirmière|médecin|métier|profession médicale	1	1
🧑‍🎓	étudiant (tous genres)	diplôme|étudiante	2	1
👨‍🎓	étudiant	diplômé|homme	1	1
👩‍🎓	étudiante	diplômée|femme	1	1
🧑‍🏫	personnel enseignant	enseignante|formateur|formatrice|professeur	2	1
👨‍🏫	enseignant	homme|instituteur|instructeur|métier|professeur	1	1
👩‍🏫	enseignante	femme|institutrice|instructrice|professeure	1	1
🧑‍⚖️	juge	balance	2	1
👨‍⚖️	juge homme	balance|justice|métier	1	1
👩‍⚖️	juge femme	balance|justice|métier	1	1
🧑‍🌾	fermier (tous genres)	fermière|jardinier|jardinière	2	1
👨‍🌾	fermier	agriculteur|homme|jardinier|métier	1	1
👩‍🌾	fermière	agricultrice|femme|jardinière|métier	1	1
🧑‍🍳	cuisinier (tous genres)	chef|cuisinière	2	1
👨‍🍳	cuisinier	chef|homme|métier	1	1
👩‍🍳	cuisinière	chef|femme|métier	1	1
🧑‍🔧	mécanicien (tous genres)	artisan|mécanicienne|plombier|électricien|électricienne	2	1
👨‍🔧	mécanicien	homme|mécanique|métier|ouvrier|plombier|électricien	1	1
👩‍🔧	mécanicienne	femme|mécanique|métier|ouvrière|plombier|électricienne	1	1
🧑‍🏭	ouvrier (tous genres)	assemblage|industrie|ouvrière|usine	2	1
👨‍🏭	ouvrier	assemblage|homme|industrie|montage|métier|usine	1	1
👩‍🏭	ouvrière	assemblage|femme|industrie|montage|métier|usine	1	1
🧑‍💼	employé de bureau (tous genres)	affaires|architecte|employé de bureau|employée de bureau	2	1
👨‍💼	employé de bureau	affaires|architecte|cadre|directeur|homme|métier	1	1
👩‍💼	employée de bureau	affaires|architecte|cadre|directrice|femme|métier	1	1
🧑‍🔬	scientifique	chimiste	2	1
👨‍🔬	scientifique homme	biologiste|chimiste|ingénieur|mathématicien|métier|physicien	1	1
👩‍🔬	scientifique femme	biologiste|chimiste|ingénieure|mathématicienne|métier|physicienne	1	1
🧑‍💻	informaticien (tous genres)	développeur|développeuse|informaticienne|logiciels|technologie	2	1
👨‍💻	informaticien	codeur|développeur|homme|inventeur|logiciels|métier|technologie	1	1
👩‍💻	informaticienne	codeuse|développeuse|femme|inventrice|logiciels|métier|technologie	1	1
🧑‍🎤	chanteur (tous genres)	artiste|chanteuse|rock|star	2	1
👨‍🎤	chanteur	acteur|artiste|homme|métier|rock|rockeur|star	1	1
👩‍🎤	chanteuse	actrice|artiste|femme|métier|rock|rockeuse|star	1	1
🧑‍🎨	artiste	palette	2	1
👨‍🎨	artiste homme	métier|palette|peintre	1	1
👩‍🎨	artiste femme	métier|palette|peintre	1	1
🧑‍✈️	pilote	avion	2	1
👨‍✈️	pilote homme	avion|métier	1	1
👩‍✈️	pilote femme	avion|métier	1	1
🧑‍🚀	astronaute	fusée	2	1
👨‍🚀	astronaute homme	casque|cosmonaute|espace|fusée|métier|spationaute	1	1
👩‍🚀	astronaute femme	casque|cosmonaute|espace|fusée|métier|spationaute	1	1
🧑‍🚒	pompier	camion de pompiers	2	1
👨‍🚒	pompier homme	camion de pompiers|casque|casque de pompier|métier	1	1
👩‍🚒	pompier femme	camion de pompiers|casque|métier	1	1
👮	officier de police	autorité|flic|homme|loi|métier|personne|policier|tenue|uniforme	0	1
👮‍♂️	policier	flic|homme|officier|police	1	1
👮‍♀️	policière	autorité|femme|flic|loi|métier|officier|personne|police|tenue|uniforme	1	1
🕵️	détective	enquêteur|espion|homme	0	1
🕵️‍♂️	détective homme	enquêteur|espion	1	1
🕵️‍♀️	détective femme	enquêteuse|enquêtrice|espionne	1	1
💂	garde	Buckingham Palace|Londres|casque|garde homme	0	1
💂‍♂️	garde homme		1	1
💂‍♀️	garde femme	Buckingham Palace|Londres|casque|métier	1	1
🥷	ninja	assassin|combat|furtif|guerrier|masqué|personne|sabre|secret|soldat	3	1
👷	personnel du bâtiment	BTP|casque|chantier|construction|homme|métier|ouvrier|personne|réparer	0	1
👷‍♂️	ouvrier du bâtiment	homme	1	1
👷‍♀️	ouvrière du bâtiment	casque|casque de chantier|chantier|femme|métier|ouvrier du bâtiment femme	1	1
🫅	personne avec une couronne	monarque|noble|royal|royauté	3	1
🤴	prince	couronne|royal|royauté	1	1
👸	princesse	conte de fées|couronne|fantastique|personne|reine	0	1
👳	personne en turban	homme avec turban|oriental|personne avec turban|visage	0	1
👳‍♂️	homme en turban		1	1
👳‍♀️	femme en turban	femme avec turban	1	1
👲	homme avec casquette chinoise	casquette mao|chapeau	0	1
🧕	femme avec foulard	bandana|femme avec un voile|hijab|mantilla|tichel|voile	1	1
🤵	personne en smoking	homme|marié|personne mariée|élégant	1	1
🤵‍♂️	homme en smoking		3	1
🤵‍♀️	femme en smoking		3	1
👰	personne mariée avec voile	mariage|mariée avec voile	0	1
👰‍♂️	homme avec voile		3	1
👰‍♀️	femme avec voile		3	1
🤰	femme enceinte		1	1
🫃	homme enceint	enceinte|grossesse|homme enceinte|personne enceinte|trop mangé|ventre	3	1
🫄	personne enceinte	grossesse|trop mangé|ventre	3	1
🤱	allaitement	bébé|maman|nourrice|nourrir le bébé|sein|soins	1	1
👩‍🍼	femme allaitant un bébé	allaitement|biberon|maman|mère|nounou|nouveau-né|personne	3	1
👨‍🍼	homme allaitant un bébé	allaitement|biberon|nouveau-né|papa|personne|père	3	1
🧑‍🍼	personne allaitant un bébé	allaitement|biberon|homme|maman|mère|nounou|nouveau-né|papa|père	3	1
👼	bébé ange	ailes|auréole|fantastique|visage|église|émoticône	0	1
🎅	père Noël	Santa Claus|bonnet|fêtes|magie|tradition	0	1
🤶	mère Noël	Santa|bonnet|fêtes	1	1
🧑‍🎄	santa	Noël|Papa Noël|Père Noël|Saint-Nicolas|joyeux Noël|noël|personne	3	1
🦸	super-héros	bien|cape|force|heroïne|héros|héroïne|personnage|sauver le monde|super pouvoir|super-pouvoir|superhéros|superman|vengeur|voler	2	1
🦸‍♂️	super-héros homme	bien|héros|super-pouvoir	2	1
🦸‍♀️	super-héroïne	bien|femme|héros|héroïne|super-pouvoir	2	1
🦹	super-vilain	cape|criminel|diabolique|déguisement|mal|mauvais|méchant|personnage|super pouvoir|super vilain|super-pouvoir	2	1
🦹‍♂️	super-vilain homme	criminel|mal|méchant|super-pouvoir	2	1
🦹‍♀️	super-vilain femme	criminelle|mal|méchante|super-pouvoir	2	1
🧙	mage	chapeau|enchantement|ensorceleur|envoûtement|jeu de rôle|magicien|personnage|sorcier|sorcière|sortilège	1	1
🧙‍♂️	mage homme	magicien|sorcier	1	1
🧙‍♀️	mage femme	ensorceleuse|sorcière	1	1
🧚	personnage féérique	Fée clochette|Obéron|Puck|Titania|ailes|déguisement|fée|féerie|magie|voler	1	1
🧚‍♂️	féetaud	Obéron|Puck	1	1
🧚‍♀️	fée	Titania	1	1
🧛	vampire	Dracula|canines|cape|conte|dents|dracula|déguisement|halloween|mort-vivant|personnage|sang	1	1
🧛‍♂️	vampire homme	Dracula|mort-vivant	1	1
🧛‍♀️	vampire femme	morte-vivante	1	1
🧜	créature aquatique	ariel|folklore|mer|océan|personnage|petite sirène|queue de poisson|sirène|trident|triton	1	1
🧜‍♂️	triton		1	1
🧜‍♀️	sirène		1	1
🧝	elfe	conte|elf|le seigneur des anneaux|legolas|magique|oreilles|personnage	1	1
🧝‍♂️	elfe homme	magique	1	1
🧝‍♀️	elfe femme	magique	1	1
🧞	génie	aladin|djinn|homme génie|lampe magique|magie|personnage|souhait|voeu|vœu	1
🧞‍♂️	génie homme	djinn	1
🧞‍♀️	génie femme	djinn	1
🧟	zombie	effrayant|flippant|halloween|horreur|mort vivant|mort-vivant|personnage|peur	1
🧟‍♂️	zombie homme	mort-vivant	1
🧟‍♀️	zombie femme	morte-vivante	1
🧌	troll	conte de fées|légende|monstre|mythe|troller	3
🫈	créature velue	bigfoot|cryptide|forêt|géant|homme sauvage|poilu|sasquatch|yéti	4
💆	personne qui se fait masser	détente|femme qui se fait masser|fermer les yeux|massage|relaxation|repos|salon|thérapie|tête|visage|zen	0	1
💆‍♂️	homme qui se fait masser	apaiser|homme qui se fait masser le visage|mal de tête|massage|migraine|relaxation|salon|tension|visage	1	1
💆‍♀️	femme qui se fait masser	massage|visage	1	1
💇	personne qui se fait couper les cheveux	barbier|beauté|ciseaux|coiffure|coupe de cheveux|femme qui se fait couper les cheveux|salon|style	0	1
💇‍♂️	homme qui se fait couper les cheveux	coiffeur|coiffure|coupe de cheveux|couper les cheveux|homme chez le coiffeur|salon de coiffure	1	1
💇‍♀️	femme qui se fait couper les cheveux	coiffure	1	1
🚶	personne qui marche	balade|en route|flâner|homme|marcher|nonchalant|piéton|promenade|se balader	0	1
🚶‍♂️	homme qui marche	piéton	1	1
🚶‍♀️	femme qui marche	marcher|piétonne|randonneuse	1	1
🚶‍➡️	personne qui marche : vers la droite	balade|en route|flâner|homme|marcher|nonchalant|personne qui marche|piéton|promenade|se balader	3	1
🚶‍♀️‍➡️	femme qui marche : vers la droite	femme qui marche|marcher|piétonne|randonneuse	3	1
🚶‍♂️‍➡️	homme qui marche : vers la droite	homme qui marche|piéton	3	1
🧍	personne debout		2	1
🧍‍♂️	homme debout		2	1
🧍‍♀️	femme debout		2	1
🧎	personne à genoux	prière|religion|à genoux	2	1
🧎‍♂️	homme à genoux	à genoux	2	1
🧎‍♀️	femme à genoux	à genoux	2	1
🧎‍➡️	personne à genoux : vers la droite	personne à genoux|prière|religion|à genoux	3	1
🧎‍♀️‍➡️	femme à genoux : vers la droite	femme à genoux|à genoux	3	1
🧎‍♂️‍➡️	homme à genoux : vers la droite	homme à genoux|à genoux	3	1
🧑‍🦯	personne avec une canne blanche	accessibilité|aveugle	2	1
🧑‍🦯‍➡️	personne avec une canne blanche : vers la droite	accessibilité|aveugle|personne avec une canne blanche	3	1
👨‍🦯	homme avec canne blanche	accessibilité|aveugle|déficient visuel|handicap|handicap visuel|malvoyant	2	1
👨‍🦯‍➡️	homme avec canne blanche : vers la droite	accessibilité|aveugle|déficient visuel|handicap|handicap visuel|homme avec canne blanche|malvoyant	3	1
👩‍🦯	femme avec canne blanche	accessibilité|aveugle|déficiente visuelle|handicap|malvoyante	2	1
👩‍🦯‍➡️	femme avec canne blanche : vers la droite	accessibilité|aveugle|déficiente visuelle|femme avec canne blanche|handicap|malvoyante	3	1
🧑‍🦼	personne en fauteuil motorisé	accessibilité|fauteuil roulant	2	1
🧑‍🦼‍➡️	personne en fauteuil motorisé : vers la droite	accessibilité|fauteuil roulant|personne en fauteuil motorisé	3	1
👨‍🦼	homme en fauteuil motorisé	accessibilité|fauteuil roulant|handicap	2	1
👨‍🦼‍➡️	homme en fauteuil motorisé : vers la droite	accessibilité|fauteuil roulant|handicap|homme en fauteuil motorisé	3	1
👩‍🦼	femme en fauteuil motorisé	accessibilité|fauteuil roulant|handicap	2	1
👩‍🦼‍➡️	femme en fauteuil motorisé : vers la droite	accessibilité|fauteuil roulant|femme en fauteuil motorisé|handicap	3	1
🧑‍🦽	personne en fauteuil roulant manuel	accessibilité|fauteuil roulant	2	1
🧑‍🦽‍➡️	personne en fauteuil roulant manuel : vers la droite	accessibilité|fauteuil roulant|personne en fauteuil roulant manuel	3	1
👨‍🦽	homme en fauteuil roulant manuel	accessibilité|fauteuil roulant|handicap	2	1
👨‍🦽‍➡️	homme en fauteuil roulant manuel : vers la droite	accessibilité|fauteuil roulant|handicap|homme en fauteuil roulant manuel	3	1
👩‍🦽	femme en fauteuil roulant manuel	accessibilité|fauteuil roulant|handicap	2	1
👩‍🦽‍➡️	femme en fauteuil roulant manuel : vers la droite	accessibilité|fauteuil roulant|femme en fauteuil roulant manuel|handicap	3	1
🏃	personne qui court	arriver|coureur|courir|course à pied|homme qui court|jogging|marathon|marathonien|pressé|rapide|sportif|vite	0	1
🏃‍♂️	homme qui court	course à pied|jogging|marathon	1	1
🏃‍♀️	femme qui court	course à pied|joggeuse|jogging|marathon|running|se dépêcher|vite|vitesse	1	1
🏃‍➡️	personne qui court : vers la droite	arriver|coureur|courir|course à pied|homme qui court|jogging|marathon|marathonien|personne qui court|pressé|rapide|sportif|vite	3	1
🏃‍♀️‍➡️	femme qui court : vers la droite	course à pied|femme qui court|joggeuse|jogging|marathon|running|se dépêcher|vite|vitesse	3	1
🏃‍♂️‍➡️	homme qui court : vers la droite	course à pied|homme qui court|jogging|marathon	3	1
🧑‍🩰	danseuse de ballet	ballerine|danse classique	4	1
💃	danseuse	danse|femme|femme qui danse|flamenco|fête|rythme|salsa|sortir danser|tango	0	1
🕺	danseur	danse|femme|flamenco|fête|homme|homme qui danse|rythme|salsa	1	1
🕴️	homme d’affaires en lévitation	affaires|costume	0	1
👯	personnes avec des oreilles de lapin	amies|bunny|danseuse|double|déguisement|femme|femmes|fille|filles|fête|jumelles|oreilles de lapin|synchro	0	1
👯‍♂️	hommes avec des oreilles de lapin	amis|danseur|faire la fête|fête|homme|oreilles de lapin	1	1
👯‍♀️	femmes avec des oreilles de lapin	danseuse|femme|fête|oreilles de lapin	1	1
🧖	personne au hammam	bien-être|chaud|détente|personne dans un sauna|relaxation|sauna|spa|vapeur	1	1
🧖‍♂️	homme au hammam	sauna	1	1
🧖‍♀️	femme au hammam	sauna	1	1
🧗	personne qui grimpe	alpiniste|escalader|grimper|grimpeur|montagne|personne qui escalade|sport	1	1
🧗‍♂️	homme qui grimpe	alpiniste|grimpeur	1	1
🧗‍♀️	femme qui grimpe	alpiniste|grimpeuse	1	1
🤺	escrimeur	escrime|escrimeuse|personne|sport|épée	1
🏇	course hippique	cheval|course de chevaux|jockey|sport	0	1
⛷️	skieur	neige|ski|sport	0
🏂	snowboardeur	homme|neige|ski|snowboard|sport	0	1
🏌️	joueur de golf	balle|golfeur|green|homme|personne|pga|pitch|sport	0	1
🏌️‍♂️	golfeur	golf|homme	1	1
🏌️‍♀️	golfeuse	femme|golf|practice|sport	1	1
🏄	personne faisant du surf	glisse|homme|mer|océan|plage|planche|sport|vagues	0	1
🏄‍♂️	surfeur	homme|surf	1	1
🏄‍♀️	surfeuse	femme|mer|océan|plage|sport|surf|vagues	1	1
🚣	personne ramant dans une barque	bateau|lac|naviguer|pêche|ramer|rameur|rivière|sport	0	1
🚣‍♂️	rameur dans une barque	bateau|homme	1	1
🚣‍♀️	rameuse dans une barque	bateau|femme|lac|navigation|plaisance|pêche|ramer|rivière|sport	1	1
🏊	personne nageant	crawl|eau|exercice|homme|nage|nageur|natation|piscine|sport	0	1
🏊‍♂️	nageur	homme|nage	1	1
🏊‍♀️	nageuse	femme|nage|natation|sport	1	1
⛹️	personne avec ballon	athlétique|basket-ball|basketteur|dribble|joueur|match|rebond|sport	0	1
⛹️‍♂️	homme avec ballon		1	1
⛹️‍♀️	femme avec ballon	basket-ball|basketteuse|sport	1	1
🏋️	haltérophile	bodybuilding|entraînement|force|haltérophilie|homme|lever des poids|muscles|personne|poids|sport	0	1
🏋️‍♂️	homme haltérophile		1	1
🏋️‍♀️	femme haltérophile	entraînement|exercice|sport	1	1
🚴	cycliste	course|guidon|homme|personne|pédaler|rouler|sport|tour de france|vélo	0	1
🚴‍♂️	cycliste homme	cyclisme|vélo	1	1
🚴‍♀️	cycliste femme	cyclisme|sport|vélo	1	1
🚵	personne en VTT	coureur|cyclisme|grimper|homme en VTT|montagne|sport|tour de France|vélo	0	1
🚵‍♂️	homme en VTT	cycliste|vélo	1	1
🚵‍♀️	femme en VTT	VTTiste|cycliste|montagne|sport|vélo	1	1
🤸	personne faisant la roue	agilité|athlète|faire la roue|femme faisant la roue|gymnaste|gymnastique|sport	1	1
🤸‍♂️	homme faisant la roue	acrobatie|content|faire la roue|garçon|gymnastique|personne|souple|sport	1	1
🤸‍♀️	femme faisant la roue	acrobatie|exercice|faire la roue|gymnaste|gymnastique|personne|sport	1	1
🤼	personnes faisant de la lutte	bataille|lutteur|lutteurs|sport	1	1
🤼‍♂️	lutteurs	athlètes|bataille|force|hommes|lutte|personne|personnes|sport|sur le ring	1	1
🤼‍♀️	lutteuses	bataille|combat|duel|femmes|lutte|lutteuse|personne|personnes|sport	1	1
🤽	personne jouant au water-polo	ballon|homme qui joue au water-polo|piscine|sport	1	1
🤽‍♂️	joueur de water-polo	ballon|eau|homme|jeu|match|personne|piscine|sport	1	1
🤽‍♀️	joueuse de water-polo	ballon|femme|nager|personne|piscine|sport	1	1
🤾	personne jouant au handball	athlète|ballon|handballeur|lancer|sport	1	1
🤾‍♂️	handballeur	handball|homme|sport	1	1
🤾‍♀️	handballeuse	athlète|attaquante|ballon|femme|handball|personne|sport|tir	1	1
🤹	personne qui jongle	artiste|cirque|gérer|jongler|jongleur|multitâche	1	1
🤹‍♂️	jongleur	acrobatie|artiste|balles|cirque|homme|jonglage|multitâche|personne	1	1
🤹‍♀️	jongleuse	femme|jonglage|multitâche	1	1
🧘	personne dans la posture du lotus	détendu|femme|méditation|personne assise en position du lotus|position du lotus|relax|relaxation|tailleur|yoga|zen	1	1
🧘‍♂️	homme dans la posture du lotus	méditation|position du lotus|yoga	1	1
🧘‍♀️	femme dans la posture du lotus	méditation|position du lotus|yoga	1	1
🛀	personne prenant un bain	baignoire|personne qui prend un bain	0	1
🛌	personne au lit	auberge|bonne nuit|coucher|dodo|dormir|fatigué|hôtel|sieste	0	1
🧑‍🤝‍🧑	deux personnes se tenant la main	couple|couple homosexuel|gay|personne|personnes se tenant par la main|poignée de main|tenir la main	2	1,5
👭	deux femmes se tenant la main	LGBT|LGBTQ|LGBTQIA|amies|amitié|amoureuses|couple|deux femmes se donnant la main|filles|gay|homosexuelles|jumelles|lesbiennes|main dans la main|meilleures amies|petite amie|rendez-vous|sœurs	0	1
👫	femme et homme se tenant la main	amis|amoureux|couple|homme et femme se donnant la main|main dans la main|petit ami|petite amie|rendez-vous	0	1
👬	deux hommes se tenant la main	Gémeaux|LGBT|amis|amitié|amoureux|couple|deux hommes se donnant la main|fils|frères|gay|homosexuels|jumeaux|main dans la main|meilleurs amis|petit ami|rendez-vous|zodiaque	0	1
💏	bisou	amour|anniversaire|baiser|couple|femme|homme	0	1
👩‍❤️‍💋‍👨	bisou : femme et homme	amour|anniversaire|baiser|couple	1	1,8
👨‍❤️‍💋‍👨	bisou : homme et homme	amour|anniversaire|baiser|couple|femme	1	1,8
👩‍❤️‍💋‍👩	bisou : femme et femme	amour|anniversaire|baiser|couple|homme	1	1,8
💑	couple avec cœur	amour|anniversaire|femme|homme|rendez-vous	0	1
👩‍❤️‍👨	couple avec cœur : femme et homme	amour|anniversaire|couple avec cœur|rendez-vous	1	1,6
👨‍❤️‍👨	couple avec cœur : homme et homme	amour|anniversaire|couple avec cœur|femme|rendez-vous	1	1,6
👩‍❤️‍👩	couple avec cœur : femme et femme	amour|anniversaire|couple avec cœur|homme|rendez-vous	1	1,6
👨‍👩‍👦	famille : homme, femme et garçon	enfant|famille avec un père, une mère et un fils|fils|homme|mère|père	1
👨‍👩‍👧	famille : homme, femme et fille	enfant|famille avec un père, une mère et un fils|fils|garçon|homme|mère|père	1
👨‍👩‍👧‍👦	famille : homme, femme, fille et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👨‍👩‍👦‍👦	famille : homme, femme, garçon et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👨‍👩‍👧‍👧	famille : homme, femme, fille et fille	enfant|famille avec un père, une mère et un fils|femme|fils|garçon|homme|mère|père	1
👨‍👨‍👦	famille : homme, homme et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|mère|père	1
👨‍👨‍👧	famille : homme, homme et fille	enfant|famille avec un père, une mère et un fils|femme|fils|garçon|mère|père	1
👨‍👨‍👧‍👦	famille : homme, homme, fille et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👨‍👨‍👦‍👦	famille : homme, homme, garçon et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👨‍👨‍👧‍👧	famille : homme, homme, fille et fille	enfant|famille avec un père, une mère et un fils|femme|fils|garçon|homme|mère|père	1
👩‍👩‍👦	famille : femme, femme et garçon	enfant|famille avec un père, une mère et un fils|fils|homme|mère|père	1
👩‍👩‍👧	famille : femme, femme et fille	enfant|famille avec un père, une mère et un fils|fils|garçon|homme|mère|père	1
👩‍👩‍👧‍👦	famille : femme, femme, fille et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👩‍👩‍👦‍👦	famille : femme, femme, garçon et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👩‍👩‍👧‍👧	famille : femme, femme, fille et fille	enfant|famille avec un père, une mère et un fils|femme|fils|garçon|homme|mère|père	1
👨‍👦	famille : homme et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|mère|père	1
👨‍👦‍👦	famille : homme, garçon et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👨‍👧	famille : homme et fille	enfant|famille avec un père, une mère et un fils|femme|fils|garçon|mère|père	1
👨‍👧‍👦	famille : homme, fille et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👨‍👧‍👧	famille : homme, fille et fille	enfant|famille avec un père, une mère et un fils|femme|fils|garçon|homme|mère|père	1
👩‍👦	famille : femme et garçon	enfant|famille avec un père, une mère et un fils|fils|homme|mère|père	1
👩‍👦‍👦	famille : femme, garçon et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👩‍👧	famille : femme et fille	enfant|famille avec un père, une mère et un fils|fils|garçon|homme|mère|père	1
👩‍👧‍👦	famille : femme, fille et garçon	enfant|famille avec un père, une mère et un fils|femme|fils|homme|mère|père	1
👩‍👧‍👧	famille : femme, fille et fille	enfant|famille avec un père, une mère et un fils|femme|fils|garçon|homme|mère|père	1
🗣️	tête qui parle	parler|silhouette	0
👤	silhouette de buste	mystère|ombre	0
👥	silhouettes de bustes	amis|bff|gens|meilleur ami|meilleure amie|meilleures amies|meilleurs amis|personnes|tout le monde	0
🫂	étreinte	accolade|amitié|au revoir|bonjour|câlin|embrassades|gratitude|merci|personne	3
👪	famille	enfant|famille avec un père, une mère et un fils|femme|fils|garçon|homme|mère|père	0
🧑‍🧑‍🧒	famille : adulte, adulte, enfant	adulte|famille : adulte	3
🧑‍🧑‍🧒‍🧒	famille : adulte, adulte, enfant, enfant	adulte|famille : adulte	3
🧑‍🧒	famille : adulte, enfant	famille : adulte|famille monoparentale	3
🧑‍🧒‍🧒	famille : adulte, enfant, enfant	famille : adulte|famille monoparentale	3
👣	traces de pas	empreintes|pied|pieds|pieds nus	0
🫆	empreinte digitale	dermatoglyphe|données biométriques|identité|sécurité	4
nature
🐵	tête de singe	Georges le petit curieux|animal|sourire|visage	0
🐒	singe	animal|primate	0
🦍	gorille	animal|primate	1
🦧	orang-outan	animal|primate|singe	2
🐶	tête de chien	animal|animal domestique|chiot|visage	0
🐕	chien	aboyer|animal|animal domestique	0
🦮	chien guide	accessibilité|animal|aveugle|malvoyant|non-voyant	2
🐕‍🦺	chien d’assistance	accessibilité|aide|animal|assistance|chien-guide|handicap	2
🐩	caniche	animal|chien	0
🐺	loup	animal|louve|tête|tête de loup	0
🦊	renard	animal|nature|tête|visage	1
🦝	raton laveur	animal|curieux|sournois	2
🐱	tête de chat	animal|chaton|miaou|minou	0
🐈	chat	animal|animal domestique|chaton|miaou|miauler	0
🐈‍⬛	chat noir	animal|chaton|félin|halloween|malchanceux|matou|miaou|superstition	3
🦁	tête de lion	animal|astrologie|crinière|fort|horoscope|roi|rugissement|safari|savane|visage|zodiaque	0
🐯	tête de tigre	animal|félin|prédateur|visage	0
🐅	tigre	animal|félin|prédateur|tigresse|zoo	0
🐆	léopard	animal|félin|prédateur|zoo	0
🐴	tête de cheval	animal|dressage|ferme|jument|équitation	0
🫎	élan	animal|bois|cervidé|mammifère|orignal|ramure	3
🫏	âne	animal|bourricot|mammifère|mule|têtu	3
🐎	cheval	animal|course hippique|hippodrome|tiercé	0
🦄	licorne	animal|licrone|tête|tête de licorne	0
🦓	zèbre	animal|noir et blanc|rayure|rayures|zébrure	1
🦌	cerf	animal|bois	1
🦬	bison	animal|buffle|cornes|herbivore|nature|troupeau	3
🐮	tête de vache	animal|lait|meuh|visage	0
🐂	bœuf	animal|astrologie|ferme|horoscope|taureau|zodiaque	0
🐃	buffle	animal|corne|zoo	0
🐄	vache	animal|ferme|lait|meuh	0
🐷	tête de cochon	animal|ferme|porc|visage	0
🐖	cochon	animal|ferme|gros|jambon|porc|truie	0
🐗	sanglier	Game of Thrones|animal	0
🐽	groin	animal|cochon|ferme|flair|museau|porc|sentir|tête de cochon	0
🐏	bélier	animal|astrologie|corne|ferme|horoscope|mouton|zodiaque	0
🐑	mouton	animal|brebis|bêler|doux|ferme|laine|lait	0
🐐	chèvre	Capricorne|animal|astrologie|ferme|fromage|horoscope|lait|zodiaque	0
🐪	dromadaire	animal|bosse|désert|une bosse	0
🐫	chameau	animal|bosse|chameau à deux bosses|deux bosses|désert	0
🦙	lama	alpaca|alpaga|animal|guanaco|laine|llama|pérou|vicuña|vigogne	2
🦒	girafe	animal|cou|taches	1
🐘	éléphant	animal|pachyderme|trompe	0
🦣	mammouth	animal|défenses|extinction|grand|géant|laineux	3
🦏	rhinocéros	animal|corne	1
🦛	hippopotame	animal|hippo	2
🐭	tête de souris	animal|visage	0
🐁	souris	animal	0
🐀	rat	animal	0
🐹	hamster	animal|animal domestique|tête|tête de hamster|visage	0
🐰	tête de lapin	animal|animal domestique|dents	0
🐇	lapin	animal|animal domestique	0
🐿️	écureuil	animal|noisettes	0
🦫	castor	animal|barrage|dents|rongeur	3
🦔	hérisson	animal|piquant|porc-épic|épines|épineux	1
🦇	chauve-souris	animal|vampire	1
🐻	ours	animal|miel|nounours|ours brun|teddy|tête|visage	0
🐻‍❄️	ours polaire	arctique|blanc	3
🐨	koala	Australie|animal	0
🐼	panda	animal|tête|tête de panda|visage	0
🦥	paresseux	animal|aï|endormi|lent	2
🦦	loutre	animal|joueur|mignon|pêcheur	2
🦨	mouffette	animal|odeur|puer|putois	2
🦘	kangourou	austalie|joey|kangoo|marsupial|marsupiaux|saut	2
🦡	blaireau	animal|ratel	2
🐾	empreintes d’animaux	empreintes de pattes|pattes	0
🦃	dindon	action de grâces|animal|dinde|oiseau|thanksgiving|volaille	0
🐔	poule	animal|coq|ferme|oiseau|poulet|volaille	0
🐓	coq	animal|oiseau|volaille	0
🐣	poussin qui éclôt	animal|bébé|naissance|naître|nouveau-né|oiseau|éclosion|œuf	0
🐤	poussin	animal|oiseau|tête de poussin	0
🐥	poussin de face	animal|bébé|nouveau-né|oiseau	0
🐦	oiseau	animal|ornithologie	0
🐧	pingouin	Antarctique|animal|banquise|manchot|oiseau	0
🕊️	colombe	animal|oiseau|paix|rameau|voler	0
🦅	aigle	animal|oiseau|rapace	1
🦆	canard	animal|coin-coin|oiseau	1
🦢	cygne	animal|jeune cygne|oiseau|vilain petit canard	2
🦉	chouette	animal|hibou|oiseau|sage	1
🦤	dodo	Dronte|Maurice|animal|espèce éteinte|extinction|grand|oiseau	3
🪶	plume	léger|oiseau|plumage|voler|écrire|écrivain	3
🦩	flamant	animal|oiseau|rose|tropical	2
🦚	paon	animal|bel oiseau|coloré|fier|fière|oiseau|paonne|prétentieux	2
🦜	perroquet	animal|oiseau|parle|pirate|répète	2
🪽	aile	angélique|aviation|céleste|mythologie|oiseau|s’envoler|s’élever|voler	3
🐦‍⬛	oiseau noir	animal|bec|corbeau|corneille|corvidé|croasser|merle	3
🪿	oie	animal|bête|cacarder|canard|jars|oiseau|troupeau|volaille|volée	3
🐦‍🔥	phénix	ailes|cendres|feu|gloire|immortel|mythologie|oiseau|renaissance|renaître|revivre|transformation	3
🐸	grenouille	animal|crapaud|tête|tête de grenouille	0
🐊	crocodile	alligator|animal|caïman|reptile|zoo	0
🐢	tortue	animal|carapace|lentement|reptile	0
🦎	lézard	animal|reptile	1
🐍	serpent	animal|reptile|serpent à sonnette|venin	0
🐲	tête de dragon	animal|mythe|tradition	0
🐉	dragon	Chine|Game of Thrones|animal|chinois|mythe|tradition	0
🦕	sauropode	animal|brachiosaure|brontosaure|dinosaure|diplodocus	1
🦖	T-Rex	T. rex|Tyrannosaurus Rex|Tyrannosaurus rex|animal|dinosaure|tyrannosaure	1
🐳	baleine soufflant par son évent	animal|baleine avec évent|mer|océan|plage|souffle	0
🐋	baleine	animal|mer|océan|plage	0
🐬	dauphin	Flipper|animal|mer|océan|plage	0
🫍	orque	baleine|marin|océan	4
🦭	phoque	animal|lion de mer|océan|otarie	3
🐟	poisson	Poissons|alimentation|animal|astrologie|horoscope|manger|nourriture|poissons|repas|zodiaque	0
🐠	poisson tropical	animal	0
🐡	poisson-lune	animal|poisson	0
🦈	requin	Dents de la mer|animal|poisson	1
🐙	pieuvre	animal|créature|mer|mollusque|océan|poulpe	0
🐚	coquille en spirale	animal|conque|coquillage|mer|plage	0
🪸	corail	océan|réchauffement climatique|récif	3
🪼	méduse	animal|aquarium|aïe|brûlure|gélatineux|invertébré|marin|mer|mou|océan|piqûre|plancton|tentacules|vie marine	3
🦀	crabe	Cancer|animal|astrologie|horoscope|mer|pinces|plage|zodiaque	0
🦞	homard	animal|bisque|fruit de mer|fruits de mer|pinces	2
🦐	crevette	aliment|crustacé|fruits de mer|nourriture	1
🦑	calamar	aliment|animal|encornet|mollusque|nourriture	1
🦪	huître	coquillage|coquille|mollusque|perle	2
🐌	escargot	animal|jardin|lentement|nature	0
🦋	papillon	animal|insecte|mignon|printemps	1
🐛	chenille	animal|insecte|jardin	0
🐜	fourmi	animal|insecte|jardin	0
🐝	abeille	animal|bourdon|guêpe|insecte|miel|nature|printemps	0
🪲	scarabée	animal|insecte	3
🐞	coccinelle	animal|bête|insecte|jardin|nature	0
🦗	criquet	animal|insecte|sauterelle	1
🪳	cafard	animal|blatte|coquerelle|insecte|nuisible	3
🕷️	araignée	animal|insecte	0
🕸️	toile d’araignée	araignée	0
🦂	scorpion	animal|astrologie|désert|horoscope|zodiaque	0
🦟	moustique	fièvre|infection|insecte|maladie|malaria|piqûre|virus	2
🪰	mouche	animal|asticot|insecte|maladie|nuisible|pourrissement|puanteur|putréfaction|tsé-tsé	3
🪱	lombric	animal|annélide|insecte|parasite|ver|ver de terre	3
🦠	microbe	amibe|bactérie|biologie|microorganisme|phagocytose|pseudopode|science|virus	2
💐	bouquet	amoureux|anniversaire|fleur|fleurs|plante|rendez-vous|roses	0
🌸	fleur de cerisier	bourgeon|plante|printemps	0
💮	fleur blanche		0
🪷	lotus	beauté|bouddhisme|calme|fleur|hindouisme|pureté|sérénité	3
🏵️	rosette	plante	0
🌹	rose	Saint-Valentin|amour|beauté|fleur|plante|rouge	0
🥀	fleur fanée	mort|rose	1
🌺	hibiscus	fleur|plante	0
🌻	tournesol	champs|fleur|plante|soleil	0
🌼	bourgeon	bouton d’or|dent-de-lion|fleur|pissenlit|plante|printemps	0
🌷	tulipe	bourgeon|fleur|plante|printemps	0
🪻	jacinthe	fleur|fleurir|indigo|lavande|lilas|lupin|mauve|muflier|plante|printemps|violet	3
🌱	jeune pousse	germe|jeune plant|plante|plantule|pousser|printemps|semis	0
🪴	plante en pot	décoration|ennuyeux|faire pousser|intérieur|nature|pousser|prendre soin	3
🌲	conifère	arbre|feuilles persistantes|forêt|pin|plante|sapin|sapin de Noël	0
🌳	arbre à feuilles caduques	feuilles caduques|feuillu|forêt|nature|plante	0
🌴	palmier	arbre|cocotier|plage|plante|tropical|tropiques	0
🌵	cactus	désert|nature|piquant|plante|sécheresse|épines	0
🌾	plant de riz	grain|plante	0
🌿	feuille	arbre|feuilles|plante	0
☘️	trèfle	Irlande|plante	0
🍀	trèfle à quatre feuilles	4|Irlande|chance|plante|porte-bonheur	0
🍁	feuille d’érable	automne|feuille morte|tomber|érable	0
🍂	feuille morte	automne|feuilles mortes|tomber	0
🍃	feuille virevoltante	bourrasque|souffle|tourbillon de feuilles|vent|virevolter	0
🪹	nid vide	branches|faire son nid|maison	3
🪺	nid avec œufs	branches|faire son nid|oiseau	3
🍄	champignon	Mario|champignon vénéneux|plante	0
🪾	arbre sans feuille	aride|hiver|sécheresse	4
food
🍇	raisin	fruit|nourriture	0
🍈	melon	fruit	0
🍉	pastèque	fruit	0
🍊	mandarine	agrume|clémentine|fruit|nourriture|orange|vitamine C	0
🍋	citron	acide|agrume|fruit|nourriture|zeste	0
🍋‍🟩	citron vert	acide|agrume|fruit|lime|mojito|tropical|zeste	3
🍌	banane	fruit|nourriture|potassium	0
🍍	ananas	fruit|nourriture|tropical	0
🥭	mangue	fruit|nourriture|tropical|tropique	2
🍎	pomme rouge	fruit|nourriture	0
🍏	pomme verte	fruit|nourriture	0
🍐	poire	fruit|nourriture	0
🍑	pêche	fruit|nourriture	0
🍒	cerises	cerise|fruit|nourriture	0
🍓	fraise	fruit|nourriture	0
🫐	myrtilles	airelles|baies|bleu|bleuets|fruit|nourriture|violet	3
🥝	kiwi	fruit|nourriture	1
🍅	tomate	fruit|légume|nourriture|plante	0
🫒	olive	aliment|apéritif|apéro|nourriture|olivier|rameau	3
🥥	noix de coco	fruit|nourriture|palmier|piña colada	1
🥑	avocat	fruit|nourriture	1
🍆	aubergine	légume|nourriture	0
🥔	pomme de terre	légume|nourriture|patate|purée	1
🥕	carotte	légume|nourriture	1
🌽	épi de maïs	ferme|nourriture	0
🌶️	piment rouge	nourriture|piquant	0
🫑	poivron	légume|piment|poivron rouge|poivron vert	3
🥒	concombre	cornichon|légume|nourriture	1
🥬	légume à feuilles vertes	bok choy|chou|chou chinois|chou frisé|chou pommé|kale|laitue|salade	2
🥦	brocoli	broccoli|chou|chou sauvage|légume	1
🧄	ail	aromate|assaisonnement|condiment|légume|vampire	2
🧅	oignon	assaisonnement|condiment|légume|ognon	2
🥜	cacahuètes	arachide|cacahuète|noisette|nourriture	1
🫘	haricots	haricot rouge|légume|légumineuse|nourriture|petit|rognon	3
🌰	châtaigne	marron|nourriture|plante	0
🫚	racine de gingembre	bière|naturel|santé|épice	3
🫛	cosse de petits pois	edamame|fève|haricot|légume|légumineuse|soja	3
🍄‍🟫	champignon marron	automne|brun|cèpe|fongus|nature|nourriture	3
🫜	légume-racine	betterave|jardin|légume|navet|racine	4
🍞	pain	miche|nourriture|pain de mie	0
🥐	croissant	nourriture|pain|petit-déjeuner|viennoiserie	1
🥖	baguette	nourriture|pain	1
🫓	galette	arepa|gordita|lavash|naan|nourriture|pain plat|pita	3
🥨	bretzel	nourriture|torsade	1
🥯	bagel	boulangerie|petit-déjeuner|sandwich|schmear	2
🥞	pancakes	crêpe|goûter|nourriture|pancake|petit-déjeuner	1
🧇	gaufre	brunch|gourmandise|goûter|moule|petit déjeuner|petit-déjeuner|pâtisserie	2
🧀	part de fromage	nourriture	0
🍖	viande sur un os	nourriture	0
🍗	cuisse de poulet	dinde|nourriture|os|volaille	0
🥩	morceau de viande	côtelette|côtelette de porc|côtelette d’agneau|nourriture|steak|viande rouge	1
🥓	lard	bacon|nourriture|porc|viande	1
🍔	hamburger	burger|cheeseburger|fast food|nourriture	0
🍟	frites	fast food|potatoes|potatœs	0
🍕	pizza	fromage|nourriture|part|pepperoni|tranche	0
🌭	hot dog	nourriture|saucisse|saucisse de Francfort	0
🥪	sandwich	nourriture|pain|pain de mie|pique-nique	1
🌮	taco	mexicain|nourriture	0
🌯	burrito	kebab|mexicain|wrap	0
🫔	tamal	mexicain|nourriture|pamonha|papillote	3
🥙	kebab	falafel|nourriture|pain pita	1
🧆	falafels	boulette|boulettes|falafel|pois chiches|seitan|soja|viande	2
🥚	œuf	nourriture	1
🍳	œuf au plat	cuisine|friture|nourriture|petit-déjeuner|poêle|poêle à frire|se faire cuire un œuf	0
🥘	plat mitonné	Espagne|casserole|paella|poêle|riz	1
🍲	marmite	nourriture|ragoût	0
🫕	fondue	Suisse|bourguignonne|chocolat|fromage|plat|poêlon|savoyarde|ski|suisse	3
🥣	bol avec cuillère	bol avec une cuillère|congee|céréales|déjeuner|petit déjeuner|soupe	1
🥗	salade verte	nourriture	1
🍿	pop-corn	cinéma|nourriture	0
🧈	beurre	gras|produit laitier	2
🧂	sel	condiment|salière|salé|saveur	2
🥫	aliments en conserve	boîte de conserve|nourriture	1
🍱	boîte déjeuner	bento|nourriture	0
🍘	galette de riz	cracker|nourriture	0
🍙	boulette de riz	japonais|nourriture|onigiri|plat	0
🍚	bol de riz	nourriture	0
🍛	riz au curry	nourriture	0
🍜	bol fumant	nouilles|nourriture|ramen|vapeur	0
🍝	spaghetti	italien|nourriture|pâtes|restaurant|sauce bolognaise	0
🍠	patate douce	nourriture|patate douce au four	0
🍢	brochette de poisson	fruits de mer|nourriture|restaurant	0
🍣	sushi	japonais|nourriture|poisson|riz	0
🍤	beignet de crevette		0
🍥	croquette de poisson	gâteau|narutomaki|nourriture|restaurant|surimi	0
🥮	gâteau de lune	automne|festival|moon cake|yuèbǐng	2
🍡	brochette de bonbons	dango|dessert|japonais|nourriture	0
🥟	boulette de pâte	dumpling|empanada|gyoza|jiaozi|pierogi|potsticker|ravioli	1
🥠	biscuit chinois	nourriture|prophétie	1
🥡	boîte à emporter	baguettes|carton|chinois|nourriture à emporter	1
🍦	glace italienne	cornet de glace|dessert|nourriture|sucré	0
🍧	granité	coupe de glace|crème glacée|dessert|glace|nourriture|restaurant|sucré	0
🍨	glace	coupe de glace|crème|crème glacée|dessert|nourriture|restaurant|sucré	0
🍩	doughnut	dessert|donut|goûter|nourriture|sucrerie|sucré	0
🍪	cookie	biscuit|dessert|goûter|gâteau|nourriture|pépites de chocolat|sucré	0
🎂	gâteau d’anniversaire	anniversaire|bougies|dessert|fête|goûter|joyeux anniversaire|nourriture|pâtisserie	0
🍰	gâteau sablé	dessert|goûter|nourriture|pâtisserie|sucré	0
🧁	cupcake	dessert|muffin|pâtisserie|sucre|sucrerie	2
🥧	tarte	décoration|garniture|gâteau|nourriture|pâte à tarte|pâtisserie|tarte aux fruits|tourte	1
🍫	barre chocolatée	chocolat|dessert|goûter|nourriture|sucré	0
🍬	bonbon	dessert|goûter|nourriture|sucrerie|sucré	0
🍭	sucette	dessert|goûter|nourriture|sucrerie|sucré	0
🍮	crème renversée	dessert|flan|nourriture|pudding|sucré	0
🍯	pot de miel	nourriture|ours|sucré	0
🍼	biberon	boisson|bébé|lait|naissance|nouveau-né|tétine	0
🥛	verre de lait	boisson	1
☕	boisson chaude	café|caféine|matin|thé	0
🫖	théière	boisson|boisson chaude|infusion|thé	3
🍵	tasse	boisson|tasse de thé sans anse|thé	0
🍶	saké	boisson|bouteille|bouteille et verre|restaurant|verre	0
🍾	bouteille de champagne	alcool|boisson|bouchon|félicitations|fête|pop	0
🍷	verre de vin	alcool|bar|boisson|club|restaurant|verre à vin	0
🍸	cocktail	alcool|bar|boisson|club|martini|verre|verre à cocktail|verre à pied	0
🍹	cocktail tropical	alcool|bar|boîte|fête|tequila sunrise|verre	0
🍺	chope	alcool|bar|bière|boisson|chope de bière|oktoberfest|picoler|pinte|santé	0
🍻	chopes de bière	alcool|boisson|santé|tchin|trinquer	0
🥂	trinquer	alcool|champagne|célébrer|fêter|santé|tchin|verre|verres	1
🥃	verre tumbler	alcool|liqueur|whisky	1
🫗	verser un liquide	accident|boisson|eau|oups|renverser|verre|vider	3
🥤	gobelet avec paille	boisson|eau|jus de fruit|jus de fruits|soda|verre avec une paille	1
🧋	thé aux perles	boba|boisson|bubble tea|bulle|lait|paille|perle|thé aux bulles|thé froid|zenzou	3
🧃	briquette de jus	boisson|carton|jus de fruits|paille	2
🧉	maté	boisson	2
🧊	glaçon	cube|froid|glace|iceberg	2
🥢	baguettes	hashi	1
🍽️	fourchette et couteau avec assiette	assiette et couverts|cuisine|restaurant|table	0
🍴	fourchette et couteau	couteau et fourchette|couverts|faim|manger|nourriture|repas|restaurant	0
🥄	cuillère	couvert|manger	1
🔪	couteau de cuisine	arme|chef|outil	0
🫙	bocal	condiments|conserver|pot|rien|récipient|sauce|vide	3
🏺	amphore	Grèce|Verseau|astrologie|cuisine|grec|horoscope|vase|zodiaque	0
travel
🌍	globe tourné sur l’Afrique et l’Europe	Afrique|Europe|Terre|afrique|espace|europe|globe présentant l’Europe et l’Afrique|monde|planète	0
🌎	globe tourné sur les Amériques	Amérique|Terre|amérique|espace|globe présentant l’Amérique|monde|planète	0
🌏	globe tourné sur l’Asie et l’Australie	Asie|Australie|Terre|asie|australie|espace|globe présentant l’Asie et l’Australie|monde|planète	0
🌐	globe avec méridiens	Internet|globe terrestre|monde|net|toile	0
🗺️	carte du monde	planisphère|voyage	0
🗾	carte du Japon	voyage	0
🧭	boussole	compas|direction|magnétique|navigation|orientation	2
🏔️	montagne enneigée	froid|neige|sommet|voyage	0
⛰️	montagne	nature|sommet|voyage	0
🛘	éboulement	avalanche|catastrophe|coulée de boue|danger|glissement de terrain|montagne|rochers|tremblement de terre	4
🌋	volcan	lave|nature|éruption	0
🗻	mont Fuji	montagne|nature|sommet|voyage	0
🏕️	camping	nature|tente avec un sapin|voyage	0
🏖️	plage avec parasol	voyage	0
🏜️	désert	voyage	0
🏝️	île déserte	cocotier|palmier|voyage	0
🏞️	parc national	nature|voyage	0
🏟️	stade		0
🏛️	monument classique	colonnes|voyage	0
🏗️	construction d’un bâtiment	chantier|grue	0
🧱	brique	argile|briques|mortier|mur|mur de briques|the wall|voie 9 3/4	2
🪨	rocher	caillou|dur|lourd|pierre|roc|roche|solide	3
🪵	bois	arbre|bûche|bûcheron|rondins|tronc	3
🛖	hutte	abri|case|maison|maisonnette|yourte	3
🏘️	maisons	bâtiment|bâtiments|maison|pavillons	0
🏚️	maison abandonnée		0
🏠	maison	bâtiment|foyer|maison simple|pavillon|résidentiel	0
🏡	maison avec jardin	foyer|pavillon|résidentiel	0
🏢	immeuble de bureaux	ville	0
🏣	bureau de poste japonais	Japon|bâtiment|poste japonaise|voyage	0
🏤	bureau de poste	bâtiment|européen	0
🏥	hôpital	bâtiment|docteur|médecin|urgences	0
🏦	banque	bâtiment	0
🏨	hôtel	bâtiment|voyage	0
🏩	love hotel	amour|bâtiment|cœur|hôtel|voyage	0
🏪	supérette	24h/24|bâtiment|magasin|supermarché|épicerie	0
🏫	école	bâtiment	0
🏬	grand magasin	bâtiment|centre commercial	0
🏭	usine	bâtiment	0
🏯	château japonais	bâtiment|voyage	0
🏰	château	bâtiment|européen|voyage	0
💒	mariage	amour|chapelle|cœur|église	0
🗼	tour de Tokyo	Japon|voyage	0
🗽	statue de la Liberté	New York|voyage	0
⛪	église	bâtiment|chapelle|chrétien|croix|religion|voyage	0
🕌	mosquée	islam|musulman|musulmane|religion|voyage	0
🛕	temple hindou	bouddhisme|pagode|religion|stupa|temple bouddhiste	2
🕍	synagogue	judaïsme|juif|juive|religion|temple|voyage	0
⛩️	sanctuaire shinto	religion|voyage	0
🕋	kaaba	islam|musulman|musulmane|religion|voyage	0
⛲	fontaine	eau	0
⛺	tente	camping|nature|voyage	0
🌁	brume	brouillard|voyage	0
🌃	nuit étoilée	ville|voyage|étoiles	0
🏙️	ville	bâtiment|voyage	0
🌄	soleil levant derrière les montagnes	lever de soleil|matin|nature|voyage	0
🌅	soleil levant	lever de soleil|matin|nature|voyage	0
🌆	ville au crépuscule	coucher de soleil|immeubles|soir|soleil|tombée de la nuit|voyage	0
🌇	coucher de soleil	coucher de soleil en ville|crépuscule|soir|tombée de la nuit|ville|voyage	0
🌉	pont de nuit		0
♨️	sources chaudes	chaud|source|vapeur	0
🎠	cheval de manège		0
🛝	toboggan	aire de jeu|glissade|jouer	3
🎡	grande roue	attractions|parc d’attractions	0
🎢	montagnes russes	attractions|parc d’attractions	0
💈	enseigne de barbier	coiffeur|coiffure|salon	0
🎪	chapiteau	cirque	0
🚂	locomotive	chemin de fer|machine à vapeur|moyen de transport|rail|tchou tchou|train|vapeur|voyage	0
🚃	wagon	chemin de fer|moyen de transport|rail|train|tram|tramway|voiture|voyage	0
🚄	TGV	chemin de fer|moyen de transport|rail|rapide|train|train à grande vitesse|vitesse|voyage	0
🚅	train à grande vitesse	TGV|chemin de fer|moyen de transport|rail|rapide|voyage	0
🚆	train	arrivée|chemin de fer|moyen de transport|rail|voyage	0
🚇	métro	moyen de transport	0
🚈	métro léger	RER|monorail|moyen de transport|rail	0
🚉	gare	RER|chemin de fer|moyen de transport|rail|train	0
🚊	tramway	RER|moyen de transport|tram|transport|trolley|trolleybus	0
🚝	monorail	moyen de transport|véhicule	0
🚞	train de montagne	chemin de fer|moyen de transport|rail|voyage|wagon	0
🚋	wagon de tramway	moyen de transport|tram|trolleybus|voiture|voyage	0
🚌	bus	moyen de transport|véhicule|école	0
🚍	bus de face	bus qui arrive|car|moyen de transport	0
🚎	trolleybus	bus|moyen de transport|tram|tramway|trolley	0
🚐	minibus	bus|moyen de transport|navette|véhicule	0
🚑	ambulance	urgences|véhicule	0
🚒	camion de pompier	pin-pon	0
🚓	voiture de police	flic|patrouille|véhicule	0
🚔	voiture de police de face	voiture de police qui arrive|véhicule	0
🚕	taxi	moyen de transport|taxi jaune|uber|véhicule	0
🚖	taxi de face	joe le taxi|new york|taxi jaune|uber|voiture	0
🚗	voiture	automobile|conduire|moyen de transport|voyage|véhicule	0
🚘	voiture de face	automobile|conduire|moyen de transport|voiture qui arrive|voyage|véhicule	0
🚙	véhicule utilitaire sport	automobile|conduire|loisirs|moyen de transport|voiture|voyage|véhicule de loisirs	0
🛻	pick-up	auto|camion benne|camionnette|pickup|plateau|poids lourd|transports|véhicule	3
🚚	camion de livraison	camionnette|moyen de transport|véhicule	0
🚛	semi-remorque	camion|moyen de transport|poids lourd|semi|véhicule	0
🚜	tracteur	moyen de transport|véhicule	0
🏎️	voiture de course	course automobile|formule 1	0
🏍️	moto	course	0
🛵	scooter		1
🦽	fauteuil roulant manuel	accessibilité|fauteuil roulant|handicap	2
🦼	fauteuil motorisé	accessibilité|fauteuil roulant|fauteuil roulant motorisé|handicap	2
🛺	tuk tuk	rickshaw|taxi|thaï|tricycle	2
🚲	vélo	bicyclette|cyclisme|moyen de transport|voyage	0
🛴	trottinette		1
🛹	planche à roulettes	glisse|longboard|skate|skateboard	2
🛼	patin à roulettes	derby|roller|roulette|sport	3
🚏	arrêt de bus		0
🛣️	autoroute	route|voyage	0
🛤️	voie ferrée	chemin de fer|rail|train|voyage	0
🛢️	baril de pétrole		0
⛽	pompe à essence	diesel|gazole|station	0
🛞	roue	cercle|pneu|tourner|voiture|véhicule	3
🚨	gyrophare	alarme|alerte|lumière|police|sirène|urgences|voiture	0
🚥	feu tricolore horizontal	carrefour|croisement|feu de circulation	0
🚦	feu tricolore vertical	carrefour|croisement|feu de circulation	0
🛑	stop	octogonal|panneau|signe	1
🚧	travaux	barrière	0
⚓	ancre	bateau|outil|voyage	0
🛟	bouée de sauvetage	flotter|sauver|sauveteur|secours|sécurité	3
⛵	voilier	bateau|mer|moyen de transport|plaisance|voyage|yacht	0
🛶	canoë	bateau|rame|ramer	1
🚤	hors-bord	bateau|luxe|moyen de transport|vedette|voyage|été	0
🛳️	paquebot	bateau|croisière|voyage	0
⛴️	ferry	bateau|moyen de transport|voyage	0
🛥️	bateau à moteur		0
🚢	navire	Titanic|bateau|croisière|moyen de transport|paquebot|voyage	0
✈️	avion	avion en vol|jet|moyen de transport|vol|voyage|véhicule	0
🛩️	petit avion	moyen de transport|voyage	0
🛫	avion au décollage	départ|moyen de transport|voyage	0
🛬	avion à l’atterrissage	arrivée|atterrissage|moyen de transport|voyage	0
🪂	parachute	chute libre|parachute ascensionnel|parapente|sensations fortes	2
💺	siège	chaise|fauteuil|place	0
🚁	hélicoptère	hélico|moyen de transport|véhicule	0
🚟	train suspendu	moyen de transport|voyage	0
🚠	téléphérique	montagne|moyen de transport|ski|télécabine	0
🚡	tramway aérien	moyen de transport|télécabine	0
🛰️	satellite	espace	0
🚀	fusée	décollage|espace|moyen de transport|voyage	0
🛸	soucoupe volante	OVNI|alien|extraterrestre|ovni	1
🛎️	cloche de comptoir	clochette|hôtel|réception|sonnette	0
🧳	bagage	valise|voyage	2
⌛	sablier	chronomètre|minuteur|sable|temps	0
⏳	sablier avec sable qui coule	attendre|chronomètre|minuteur|temps	0
⌚	montre	heure	0
⏰	réveil	alarme|attendre|dring|heure|matin|retard|sonnerie	0
⏱️	chronomètre	heure|temps	0
⏲️	horloge	heure|minuteur|temps	0
🕰️	pendule	horloge|horloge posée	0
🕛	midi/minuit	0 h|12 h|heure|horloge|midi|midi pile|minuit|minuit pile	0
🕧	midi/minuit et demie	00 h 30|12 h 30|heure|horloge|midi et demi|minuit et demi	0
🕐	une heure	1 h|13 h|horloge|treize heures	0
🕜	une heure et demie	1 h 30|13 h 30|horloge|treize heures trente	0
🕑	deux heures	14 h|2 h|heure|horloge|quatorze heures	0
🕝	deux heures et demie	14 h 30|2 h 30|heure|horloge|quatorze heures trente	0
🕒	trois heures	15 h|3 h|heure|horloge|quinze heures	0
🕞	trois heures et demie	15 h 30|3 h 30|heure|horloge|quinze heures trente	0
🕓	quatre heures	16 h|4 h|seize heures	0
🕟	quatre heures et demie	16 h 30|4 h 30|heure|horloge|seize heures trente	0
🕔	cinq heures	17 h|5 h|dix-sept heures|heure|horloge	0
🕠	cinq heures et demie	17 h 30|5 h 30|dix-sept heures trente|heure|horloge	0
🕕	six heures	18 h|6 h|dix-huit heures|heure|horloge	0
🕡	six heures et demie	18 h 30|6 h 30|dix-huit heures trente|heure|horloge	0
🕖	sept heures	19 h|7 h|dix-neuf heures|heure|horloge	0
🕢	sept heures et demie	19 h 30|7 h 30|dix-neuf heures trente|heure|horloge	0
🕗	huit heures	20 h|8 h|heure|horloge|vingt heures	0
🕣	huit heures et demie	20 h 30|8 h 30|heure|horloge|vingt heures trente	0
🕘	neuf heures	21 h|9 h	0
🕤	neuf heures et demie	21 h 30|9 h 30|heure|horloge|vingt et une heures trente	0
🕙	dix heures	10 h|22 h|heure|horloge|vingt-deux heures	0
🕥	dix heures et demie	10 h 30|22 h 30|heure|horloge|vingt-deux heures trente	0
🕚	onze heures	11 h|23 h|heure|horloge|vingt-trois heures	0
🕦	onze heures et demie	11 h 30|23 h 30|heure|horloge|vingt-trois heures trente	0
🌑	nouvelle lune	espace|sombre	0
🌒	lune croissante	espace|nuit	0
🌓	premier quartier de lune	espace|nuit|premier quartier	0
🌔	lune gibbeuse croissante	croissant|espace|gibbeux|nuit	0
🌕	pleine lune	espace|nuit	0
🌖	lune gibbeuse décroissante	décroissant|espace|gibbeux|nuit	0
🌗	dernier quartier de lune	dernier quartier|espace	0
🌘	lune décroissante	croissant|croissant de lune|espace|lune descendante|nuit	0
🌙	croissant de lune	Ramadan|espace|nuit	0
🌚	nouvelle lune avec visage	espace|nouvelle lune à visage|nuit	0
🌛	premier quartier de lune avec visage	croissant de lune|espace|lune à visage|nuit|premier quartier de lune	0
🌜	dernier quartier de lune avec visage	croissant de lune|dernier quartier de lune|lune à visage|nuit	0
🌡️	thermomètre	météo	0
☀️	soleil	beau temps|brillant|espace|grand soleil|météo|rayons	0
🌝	pleine lune avec visage	lune à visage|nuit|pleine lune|sourire	0
🌞	soleil avec visage	chaleur|chaud|ensoleillé|jour|lumière|météo|plage|rayon de soleil|soleil à visage|éclatant	0
🪐	planète à anneaux	saturne|saturnien|saturnienne	2
⭐	étoile	astronomie|nuit	0
🌟	étoile brillante	nuit|nuit étoilée|succès|éclat|étincelant|étincelle	0
🌠	étoile filante	espace|nuit	0
🌌	voie lactée	espace	0
☁️	nuage	gris|météo	0
⛅	soleil derrière les nuages	caché|météo|nuage|nuageux|soleil derrière nuages	0
⛈️	nuage avec éclair et pluie	météo|orage	0
🌤️	soleil derrière un petit nuage	caché|météo|soleil derrière petit nuage	0
🌥️	soleil derrière un gros nuage	caché|météo|soleil derrière gros nuage	0
🌦️	soleil derrière un nuage de pluie	caché|gouttes|météo|soleil derrière un nuage	0
🌧️	nuage avec pluie	averse|gouttes|mauvais temps|météo|nuage de pluie	0
🌨️	nuage avec neige	flocons|froid|hiver|météo|nuage de neige	0
🌩️	nuage avec éclair	nuage avec un éclair|orage|orageux|temps	0
🌪️	tornade	cyclone|météo|nuage|tourbillon	0
🌫️	brouillard	brume|fog|météo|nuage	0
🌬️	vent avec visage	météo|nuage|souffle|visage du vent	0
🌀	cyclone	spirale|tourbillon|typhon|vertige	0
🌈	arc-en-ciel	Gay Pride|LGBTQIA|bisexuelle|homosexuelle|lesbienne|météo|nature|pluie|transgenre	0
🌂	parapluie fermé	météo|pluie	0
☂️	parapluie ouvert	pluie	0
☔	parapluie avec gouttes de pluie	météo|parapluie avec gouttes	0
⛱️	parasol sur le sol	météo|parapluie|parapluie au sol|plage|pluie|soleil|voyage	0
⚡	haute tension	courant|danger|nature|orage|symbole haute tension|vitesse|éclair|électricité	0
❄️	flocon	flocon de neige|froid|météo|neige	0
☃️	bonhomme de neige	bonhomme de neige avec flocons|flocons	0
⛄	bonhomme de neige sans neige	bonhomme de neige|bonhomme de neige sans flocons|froid	0
☄️	comète	espace|météore	0
🔥	feu	allumer|brûler|chaud|flamme|fournaise|incendie	0
💧	goutte d’eau	BD|eau|froid|larme|météo|nature|pluie|sueurs froides|tristesse	0
🌊	vague	Kanagawa|eau|lame|large|marée|mer|nature|océan|remous|rouleau|surf	0
activities
🎃	citrouille	Halloween|halloween|lanterne	0
🎄	sapin de Noël	arbre|fête|fêtes|guirlandes	0
🎆	feu d’artifice	14 juillet|artifice|fête	0
🎇	cierge magique	14 juillet|artifice|feu d’artifice|fête|étincelle|étincelles	0
🧨	pétard	dynamite|explosif|explosive|feu d’artifice|tnt|étincelle	2
✨	étincelles	*|magie|nuit|nuit étoilée|scintiller|étoile|étoiles	0
🎈	ballon gonflable	anniversaire|ballon de baudruche|fête	0
🎉	cotillons	anniversaire|fête|super	0
🎊	confettis	anniversaire|fête	0
🎋	arbre à vœux	Japon|Tanabata|fête|prières	0
🎍	bambou décoratif	fête|japonais|plante	0
🎎	poupées japonaises	Japon|festival	0
🎏	koinobori	carpe|fête	0
🎐	carillon éolien	clochette|fête|vent	0
🎑	cérémonie de la lune		0
🧧	enveloppe rouge	argent|bonne chance|cadeau|hóngbāo|lai see	2
🎀	ruban	fête|nœud|ruban rose	0
🎁	cadeau	Noël|anniversaire|cadeau emballé|fête|nœud|surprise	0
🎗️	ruban de mémoire	souvenir	0
🎟️	billet d’entrée	place|spectacle	0
🎫	billet	place|spectacle	0
🎖️	médaille militaire		0
🏆	trophée	champion|championne|coupe|gagner|prix|victoire	0
🏅	médaille sportive	champion|championne|médaille d’or|sport|vainqueur|victoire	0
🥇	médaille d’or	1er|or|premier	1
🥈	médaille d’argent	2e|argent|deuxième	1
🥉	médaille de bronze	3e|troisième	1
⚽	ballon de football	balle|sport	0
⚾	baseball	balle|balle de baseball|sport	0
🥎	softball	balle|gant|sports	2
🏀	basket	ballon|basket-ball|panier|sport	0
🏐	volley-ball	ballon|jeu|match|sport|volley	0
🏈	football américain	Super Bowl|ballon|sport	0
🏉	rugby	ballon|sport	0
🎾	tennis	balle|balle de tennis|sport	0
🥏	disque volant	discoplane|disque-volant|frisbee|sport|ultimate|ultime-passe	2
🎳	bowling	boule|jeu|partie|quilles|sport|strike	0
🏏	cricket	balle|balle de cricket|batte|jeu|match|sport	0
🏑	hockey sur gazon	balle|crosse|sport	0
🏒	hockey sur glace	crosse|palet|sport	0
🥍	crosse	balle|but|lacrosse|raquette|sport	2
🏓	ping-pong	balle|jeu|partie|raquette|sport|tennis de table	0
🏸	badminton	jeu|match|raquette|sport|volant	0
🥊	gant de boxe	sport	1
🥋	tenue d’arts martiaux	arts martiaux|judo|karaté|kimono|sport|taekwondo	1
🥅	cage	but|filet|sport	1
⛳	drapeau de golf	sport|trou	0
⛸️	patin à glace	patiner|patinoire|sport	0
🎣	pêche à la ligne	canne à pêche|sport	0
🤿	masque de plongée	apnée|masque et tuba|plonger|snorkeling|tuba	2
🎽	maillot de course	athlétisme|course à pied|jogging|running|sport|tee-shirt de course	0
🎿	ski	neige|sport	0
🛷	luge	glisser|neige|traîneau	1
🥌	pierre de curling	granit|jeu|match|partie|sport	1
🎯	dans le mille	cible|fléchettes|jeu	0
🪀	yoyo	descendre|jouet|monter|osciller	2
🪁	cerf-volant	planer|voler	2
🔫	pistolet à eau	arme|arme à feu|flingue|revolver	0
🎱	boule de billard	8|boule magique|huit|jeu|pool	0
🔮	boule de cristal	avenir|magie|voyant|voyante	0
🪄	baguette magique	abracadabra|magicien|magie|sorcier|sorcière|sort|tour de magie	3
🎮	jeu vidéo	joystick|manette|playstation|xbox	0
🕹️	manette de jeu	jeu vidéo|joystick	0
🎰	machine à sous	casino|jeu	0
🎲	dés	dé|hasard|jeu	0
🧩	pièce de puzzle	assemblage|indice|interloqué|pièce manquante|énigme	2
🧸	ours en peluche	jeu|jouet|nounours	2
🪅	piñata	5 mai|bonbons|cinco de mayo|confiseries|fête|mexicain	3
🪩	boule à facettes	briller|danse|disco|fête|soirée	3
🪆	poupées russes	emboîté|empiler|jouet|matriochka|poupée gigogne|poupée russe|russe|russie	3
♠️	pique	carte|couleur|jeu	0
♥️	cœur cartes	cartes à jouer|couleur|jeu|rouge	0
♦️	carreau	carreaux|carte|couleur|jeu	0
♣️	trèfle cartes	cartes à jouer|couleur|jeu|noir	0
♟️	pion d’échec	duper|sacrifiable|échec	2
🃏	carte Joker	cartes à jouer|jeu	0
🀄	dragon rouge mahjong	jeu|mah-jong	0
🎴	jeu des fleurs	carte|carte à jouer|fleur|japonais	0
🎭	spectacle vivant	acteur|actrice|art|masque|théâtre	0
🖼️	cadre avec image	art|musée|peinture|tableau|tableau encadré	0
🎨	palette de peinture	art|artiste|couleurs|musée de peinture|peindre|peintre	0
🧵	bobine de fil	aiguille|coudre|couture|ficelle	2
🪡	aiguille à coudre	broderie|couture|fil à coudre|points|suture|tailleur	3
🧶	fil	boule|crochet|laine|pelote|tricot	2
🪢	nœud	attacher|corde|entrelacer|lien|noué|tordre	3
objects
👓	lunettes de vue	accessoire|vêtements|yeux|œil	0
🕶️	lunettes de soleil	lunettes noires	0
🥽	lunettes	lunettes de chimiste|lunettes de labo|lunettes de piscine|lunettes de protection|lunettes de soudage|lunettes de soudure|masque|natation|protection des yeux|soudage	2
🥼	blouse blanche	docteur|expérience|expérimentation|labo|laboratoire|manteau blanc|médecin|scientifique|vêtements	2
🦺	gilet de sécurité	chantier|fluo|gilet jaune|gilet orange|sûreté|visibilité	2
👔	cravate	chemise|travail|vêtements	0
👕	T-shirt	bleu|chemise|courses|décontracté|polo|shopping|tee-shirt|vêtements|week-end	0
👖	jean	bleu|courses|denim|pantalon|shopping|vêtements|week-end	0
🧣	foulard	cou|froid|glagla|vêtements|écharpe	1
🧤	gants	gant|main|vêtements	1
🧥	manteau	froid|glagla|veste|vêtements	1
🧦	chaussettes	pieds|vêtements	1
👗	robe	courses|jolie|shopping|vêtements|élégante	0
👘	kimono	vêtements	0
🥻	sari	inde|mode|robe|traditionnel|vêtement	2
🩱	maillot de bain une pièce	maillot de bain|maillot une pièce	2
🩲	slip	maillot de bain|slip de bain|sous-vêtement|une pièce	2
🩳	short	baignade|caleçon|maillot de bain|piscine|plage|short de bain|sous-vêtement	2
👙	bikini	maillot de bain|nager|piscine|plage|vêtements	0
👚	vêtements de femme	chemise|chemisier|courses|shopping	0
🪭	éventail	agiter|chaleur|charmer|chaud|danse|danser|rafraîchir|timide|éventer	3
👛	porte-monnaie	accessoire|courses|monnaie|sac à main|shopping|vêtements	0
👜	sac à main	accessoire|courses|shopping|vêtements	0
👝	pochette	accessoire|sac|sac à main|trousse|vêtements	0
🛍️	sacs de shopping	achats|courses|sac	0
🎒	cartable	sac|sac à dos|école	0
🩴	tong	claquettes|mer|plage|sandales|sandales de plage|tatanes|tongs|été	3
👞	chaussure d’homme	accessoire|coup de pied|courses|homme|marron|pied|shopping|vêtements	0
👟	chaussure de sport	accessoire|athlétisme|basket|coup de pied|courir|courses|shopping|tennis|vite|vêtements	0
🥾	chaussure de randonnée	camping|chaussure de marche|chaussures de chantier|chaussures de montagne|chaussures de sécurité|chaussures marron|marche|rando|timberland|vêtements	2
🥿	chaussure plate	ballerine|chaussure sans lacets|chaussures plates|mule|vêtements	2
👠	chaussure à talon haut	accessoire|chaussure de femme|chaussure à talon|courses|mode|shopping|stilletto|talon aiguille|talon haut|vêtements	0
👡	sandale de femme	chaussure|chaussure de femme|chaussure à talon|talon haut|vêtements	0
🩰	chaussons de danse	ballerines|ballet|chaussures|classique	2
👢	botte de femme	accessoire|chaussure|courses|shopping|vêtements	0
🪮	peigne afro	cheveux|démêler|démêloir|peigner	3
👑	couronne	accessoire|famille royale|monarchie|monarque|reine|roi|royauté|succès|vêtements	0
👒	chapeau de femme	vêtements	0
🎩	haut de forme	accessoire|chapeau|haut-de-forme|magie|vêtements|élégant	0
🎓	toque universitaire	accessoire|chapeau|diplôme|université|vêtements|étudiant	0
🧢	casquette américaine	baseball cap|casquette de baseball|chapeau|vêtements	1
🪖	casque militaire	armée|guerre|guerrier|protection|soldat|équipement	3
⛑️	casque de secouriste	assistance|casque croix blanche|casque de sauveteur|croix|secours	0
📿	chapelet	accessoire|collier|perles|prière|religion|vêtements	0
💄	rouge à lèvres	cosmétiques|maquillage|rendez-vous	0
💍	bague	alliance|amour|brillant|diamant|fiançailles|mariage|solitaire|étincelant	0
💎	pierre précieuse	argent|bijou|diamant|fiançailles|joyau|mariage|romantique	0
🔇	muet	chut|enceinte|haut-parleur barré|haut-parleur d’enceinte|silence|son|sourdine	0
🔈	volume des enceintes faible	enceinte|haut-parleur|haut-parleur d’enceinte|son|volume bas	0
🔉	volume des enceintes moyen	enceinte|haut-parleur|haut-parleur d’enceinte|son|volume moyen	0
🔊	volume des enceintes élevé	enceinte|fort|haut-parleur|haut-parleur d’enceinte|musique|son|volume élevé	0
📢	haut-parleur	communication|fort|message|mégaphone|son	0
📣	porte-voix	encourager|hourra|manifestation|mégaphone	0
📯	cor postal	cor de facteur|facteur|poste	0
🔔	cloche	clochette|sonner	0
🔕	alarme désactivée	barrée|cloche|silence	0
🎼	partition	musique|note	0
🎵	note de musique		0
🎶	notes de musique	note|partition	0
🎙️	micro de studio	chant|enregistrement|microphone|musique	0
🎚️	curseur de niveau	musique	0
🎛️	boutons de réglage	boutons de commande|boutons de contrôle|commande|musique|réglages	0
🎤	micro	chanter|karaoke|karaoké|microphone|musique	0
🎧	casque	musique|son|écouteur|écouteurs	0
📻	radio	actualités|communication|loisirs|musique|vidéo	0
🎷	saxophone	instrument|musique	0
🎺	trompette	instrument|musique	0
🪊	trombone à coulisse	cuivre|instrument|jazz|musique	4
🪗	accordéon	bandonéon|concert|concertina|instrument|musique|mélodie|piano à bretelles	3
🎸	guitare	guitare électrique|instrument|musique	0
🎹	piano	clavier|instrument|musique|touches	0
🎻	violon	instrument|musique	0
🪕	banjo	cordes|instrument|instrument à cordes|musique	2
🥁	batterie	baguette|baguettes|musique|tambour	1
🪘	djembé	battement|conga|instrument|musique|percussions|rythme|tambour	3
🪇	maracas	cha cha cha|danse|danser|fête|hochet|instrument|musique|percussion|secouer	3
🪈	flûte	bois|fanfare|fifre|flûte à bec|flûtiste|instrument|musique|orchestre|piccolo	3
🪉	harpe	amour|cupidon|instrument|musique|orchestre	4
📱	téléphone portable	communication|smartphone	0
📲	appel entrant	communication|recevoir un appel|smartphone|téléphone portable avec une flèche	0
☎️	téléphone	téléphone rouge	0
📞	combiné téléphonique	communication|téléphone	0
📟	bipeur	bip|communication|pager	0
📠	fax	communication|télécopieur	0
🔋	pile		0
🪫	pile faible	batterie|batterie faible|déchargé|électronique|énergie faible	3
🔌	câble avec fiche électrique	branché|prise|prise électrique|électricité	0
💻	ordinateur portable	bureau|travail	0
🖥️	ordinateur de bureau	moniteur	0
🖨️	imprimante	imprimer|ordinateur	0
⌨️	clavier	informatique|ordinateur	0
🖱️	souris d’ordinateur	informatique	0
🖲️	boule de commande	informatique|ordinateur|souris à boule|trackball	0
💽	disque d’ordinateur	minidisc	0
💾	disquette	disque|informatique|ordinateur	0
💿	CD	DVD|blu-ray|disque	0
📀	DVD	CD|blu-ray|disque	0
🧮	abaque	boulier|calcul|calculation|math|mathématiques	2
🎥	caméra	cinéma|film|filmer|réalisateur|réalisatrice|vidéo	0
🎞️	pellicule	bande|cinéma|film	0
📽️	projecteur cinématographique	cinéma|film|vidéo	0
🎬	clap	action|film|ça tourne	0
📺	téléviseur	TV|petit écran|télé|télévision	0
📷	appareil photo	selfie|vidéo	0
📸	appareil photo avec flash	appareil photo	0
📹	caméscope	caméra|filmer|vidéo	0
📼	cassette vidéo	magnétoscope|vhs|vidéocassette|vintage	0
🔍	loupe orientée à gauche	agrandir|chercher|détective|loupe gauche|recherche	0
🔎	loupe orientée à droite	agrandir|chercher|détective|loupe droite|recherche	0
🕯️	bougie	chandelle|lumière	0
💡	ampoule	BD|allumer|bande dessinée|dessin|idée|lampe|lumière	0
🔦	torche	lampe torche|lampe électrique|lumière|outil	0
🏮	lampion rouge	japonais|lanterne|lumière|restaurant	0
🪔	diya	Diwali|fête inde|huile|lampe|lampe inde|lampe à beurre|ārtī	2
📔	carnet avec couverture	cahier|livre|école|écrire	0
📕	livre fermé	apprendre|enseignement|lire|littérature|livre rouge|manuel scolaire|savoir|école	0
📖	livre ouvert	apprendre|bibliothèque|enseignement|lecture|lire|littérature|manuel scolaire|roman|savoir|école|étudier	0
📗	livre vert	apprendre|bibliothèque|enseignement|lecture|lire|littérature|manuel scolaire|savoir|école|étudier	0
📘	livre bleu	apprendre|lecture|lire|littérature|manuel scolaire|roman|école|éducation	0
📙	livre orange	apprendre|lecture|lire|littérature|manuel scolaire|roman|école|éducation	0
📚	livres	apprendre|bibliothèque|enseignement|lecture|lire|littérature|manuels scolaires|roman|savoir|école|étudier	0
📓	carnet	cahier|écrire	0
📒	carnet de compte	cahier|classeur|grand livre	0
📃	page enroulée	document	0
📜	parchemin	papier	0
📄	page	document	0
📰	journal	actualités|communication|gros titres|presse|une	0
🗞️	journal roulé	actualités|presse	0
📑	signets	marque|marqueur|onglets|signet	0
🔖	marque-page	marqueur|signet	0
🏷️	étiquette		0
🪙	pièce	argent|euro|fortune|métal|or|pièce de monnaie|riche|sou|trésor	3
💰	sac plein d’argent	argent|avare|banque|dollar|parier|payer|sac d’argent	0
🪎	coffre au trésor	argent|argenterie|bijoux|butin|objets de valeur|or|pierre précieuse|richesse	4
💴	billet en yens	argent|billet de banque|payer	0
💵	billet en dollars	argent|billet de banque|dollar|payer	0
💶	billet en euros	argent|billet de banque|payer	0
💷	billet en livres	argent|billet de banque|payer	0
💸	billet avec des ailes	argent|billet de banque|dollars|payer	0
💳	carte bancaire	argent|banque|carte de crédit|payer	0
🧾	reçu	compta|comptabilité|comptable|facture|faire les comptes|justificatif|preuve|ticket de caisse	2
💹	courbe avec yen en hausse	banque|croissance|devise|graphique|marché|monnaie|tendance	0
✉️	enveloppe	courrier électronique|e-mail|lettre|message	0
📧	e-mail	courriel|courrier électronique|lettre|message	0
📨	message reçu	courriel|courrier|courrier électronique|e-mail|enveloppe|envoyer|lettre|message électronique|recevoir	0
📩	enveloppe avec flèche	communication|courriel|courrier électronique|e-mail|envoi|envoyer|message|message envoyé|message électronique	0
📤	boîte d’envoi	courriel|courrier électronique|e-mail|envoyer|flèche|lettre|message|message électronique	0
📥	boîte de réception	courriel|courrier électronique|e-mail|flèche|lettre|message|message électronique|recevoir	0
📦	colis	boîte|livraison|paquet	0
📫	boîte aux lettres fermée drapeau levé	boîte aux lettres|courrier	0
📪	boîte aux lettres fermée drapeau baissé	boîte aux lettres|courrier	0
📬	boîte aux lettres ouverte drapeau levé	boîte aux lettres|courrier	0
📭	boîte aux lettres ouverte drapeau baissé	boîte aux lettres|courrier	0
📮	boîte aux lettres	courrier|poste	0
🗳️	urne électorale	a voté|bulletin de vote|urne électorale avec un bulletin|voter	0
✏️	crayon	crayon à papier|gomme|mine	0
✒️	stylo plume noir	écrire	0
🖋️	stylo plume	écrire	0
🖊️	stylo	stylo bille|stylo-bille|écrire	0
🖌️	pinceau	peinture	0
🖍️	crayon pastel	rouge	0
📝	mémo	bloc-notes|crayon|écrire	0
💼	porte-documents	accessoire|bureau|cartable	0
📁	dossier	fichier|répertoire	0
📂	dossier ouvert	ouvrir|ouvrir le dossier|répertoire	0
🗂️	intercalaires	classement|classeur|index|intercalaire	0
📅	calendrier	date	0
📆	éphéméride	agenda|calendrier|date|planning	0
🗒️	bloc-notes à spirale	bloc-notes à spirales|cahier|notes	0
🗓️	calendrier à spirale	bloc-notes|calendrier à spirales	0
📇	carnet d’adresses	carte|fiche|index|rolodex|vintage	0
📈	graphique en hausse	croissance|données|haut|tendance	0
📉	graphique en baisse	bas|chute|données|négatif|tendance	0
📊	graphiques à barres	données|graphique	0
📋	porte-bloc	fournitures|liste|presse-papiers	0
📌	punaise	fournitures	0
📍	épingle	carte|emplacement|fournitures|punaise ronde	0
📎	trombone	fournitures	0
🖇️	trombones	fournitures	0
📏	règle	fournitures|mathématiques|règle plate	0
📐	équerre	fournitures|mathématiques	0
✂️	ciseaux	couper|découper|fournitures|papier	0
🗃️	boîte à dossiers	classeur|dossier	0
🗄️	meuble à dossiers	classement|classer|classeur|dossier	0
🗑️	corbeille à papiers	poubelle	0
🔒	cadenas fermé	privé|verrouiller|verrouillé	0
🔓	cadenas ouvert	déverrouiller|ouvrir	0
🔏	cadenas fermé avec stylo	cadenas avec un stylo plume|confidentiel|privé|stylo plume|verrouillé	0
🔐	cadenas fermé avec clé	cadenas avec une clé|privé|sécurisé|verrouillé	0
🔑	clé	mot de passe|ouvrir|serrure	0
🗝️	clé ancienne	fermer|indice|serrure|verrouiller	0
🔨	marteau	outil|réparer|travaux	0
🪓	hache	bois|bûcheron|fendre|hachette	2
⛏️	pioche	mine|outil	0
⚒️	marteau et pioche	burin|marteau et burin|outil|outils	0
🛠️	marteau et clé à molette	clé à molette|outil|outils	0
🗡️	dague	arme|couteau|poignard	0
⚔️	épées croisées	arme|armes	0
💣	bombe	BD|bande dessinée|boum|danger|dessin|explosion	0
🪃	boomerang	aborigène|australie|jeu|outil|retour|répercussion	3
🏹	arc et flèche	Sagittaire|archer|astrologie|horoscope|sport|tir à l’arc|zodiaque	0
🛡️	bouclier	arme	0
🪚	scie	bois|outil|scie à bois|scie égoïne|scier	3
🔧	clé à molette	outil|travaux	0
🪛	tournevis	outil|outillage|vis	3
🔩	vis et écrou	boulon|outil|travaux	0
⚙️	roue dentée	engrenage|outil	0
🗜️	serre-joint	compresser|comprimer|outil|serre-joints	0
⚖️	balance à poids	astrologie|horoscope|justice|zodiaque	0
🦯	canne blanche	accessibilité|aveugle|déficient visuel|malvoyant	2
🔗	chaînons	chaîne|maillons|mousqueton	0
⛓️‍💥	chaîne brisée	chaîne cassée|chaîne rompue|liberté	3
⛓️	chaînes	chaîne	0
🪝	crochet	accrocher|appâter|attraper|capitaine|ferrer|hameçon|hameçonner	3
🧰	boîte à outils	caisse à outils|coffre|mécanique|mécano|outil	2
🧲	aimant	aimanter|attirer|attraction|fer à cheval|magnet|magnétique|positif négatif	2
🪜	échelle	ascension|barreau|escabeau|grimper|monter|échelon	3
🪏	pelle	bêche|creuser|trou	4
⚗️	alambic	chimie|outil	0
🧪	tube à essai	chimie|chimiste|expérience|expérimentation|labo|laboratoire|réaction|science|sciences	2
🧫	boîte de pétri	bactérie|bactériologie|biologie|biologiste|boîte de petri|culture|labo|laboratoire|micro-organismes|microbiologie|science	2
🧬	adn	biologie|biologiste|gène|génétique|science|vie|évolution	2
🔬	microscope	expérience|laboratoire|outil|science	0
🔭	télescope	astronomie|espace|outil|planètes|science	0
📡	antenne satellite	antenne parabolique|parabole|science	0
💉	seringue	aiguille|docteur|malade|médecine|piqûre|vaccin|vaccination	0
🩸	goutte de sang	don du sang|menstruation|menstruations|médecine|règles	2
💊	pilule	docteur|gélule|malade|médecine|médicament|vitamines	0
🩹	sparadrap	bandage|bobo|médecine|pansement|premiers secours	2
🩼	béquille	accident|aide|blessé|boiter|canne|handicap	3
🩺	stéthoscope	cœur|diagnostic|docteur|médecin|médecine|poumons	2
🩻	radiographie	cage thoracique|docteur|médical|os|rayons X|squelette	3
🚪	porte	placard|porte d’entrée	0
🛗	ascenseur	accessibilité|descente|monte-charge|monte-personnes|montée	3
🪞	miroir	beauté|glace|image|maquillage|psyché|reflet	3
🪟	fenêtre	air frais|cadre|carreaux|ouverture|transparent|vitre|vue	3
🛏️	lit	dormir|hôtel	0
🛋️	canapé et lampe	canapé avec une lampe	0
🪑	chaise	assis|siège	2
🚽	toilettes	WC|cabinets	0
🪠	ventouse	bouché|déboucheur|dégorgement|outil|plombier|succion|toilettes	3
🚿	douche	eau|pommeau de douche	0
🛁	baignoire	bain|mousse	0
🪤	tapette à souris	appât|apât|fromage|leurre|piège|piège à souris|rat	3
🪒	rasoir	coupant|lame|raser|tranchant	2
🧴	bouteille de lotion	après-shampoing|crème hydratante|crème pour le corps|crème solaire|flacon|hydratant|shampoing|shampooing	2
🧷	épingle de sûreté	couche|imperdable|lange|punk rock|épingle de nourrice|épingle à nourrice	2
🧹	balai	balais|balayage|ménage|nettoie|nettoyage|nettoyer|nettoyé|sorcière	2
🧺	panier	agriculture|cueillette|lessive|linge|pique-nique	2
🧻	rouleau de papier	essuie-tout|papier hygiénique|papier toilette|rouleau de pq	2
🪣	seau	conteneur|plage	3
🧼	savon	bain|bulles|lavage|laver|me lave|me laver|mousse|pain de savon|porte-savon|se lave|se laver	2
🫧	bulles	bulle|propre|savon|sous l’eau	3
🪥	brosse à dents	brosser les dents|dentaire|hygiène|laver|laver les dents|salle de bain	3
🧽	éponge	absorbante|absorbe|laver|nettoyage|nettoyer|poreuse|savonner	2
🧯	extincteur	chaud|feu|fire|incendie|éteindre	2
🛒	chariot	caddie|courses|panier|shopping|supermarché	1
🚬	cigarette	cigarette allumée|fumer|fumeur|signe Fumeur	0
⚰️	cercueil	enterrement|mort|obsèques|vampire	0
🪦	pierre tombale	RIP|cimetière|enterrement|funérailles|mort|mémorial|stèle|sépulture|tombe	3
⚱️	urne funéraire	cendres|mort|obsèques	0
🧿	mauvais œil	amulette|l’oeil bleu|mauvais oeil|nazar|nazar boncuk|nazarboncuk|perle|superstition|talisman|talisman turc|œil bleu	2
🪬	main de Fatma	Myriam|amulette|chance|hamsa|khamsa|protection	3
🗿	moai	moaï|monolithe|statue|voyage|île de Pâques	0
🪧	pancarte	affiche|grève|manifestation|panneau|protestation|signe|écriteau	3
🪪	carte d’identité	justificatif|papiers|permis de conduire|pièce d’identité|sécurité	3
symbols
🏧	distributeur de billets	argent|banque|dab|distributeur automatiques de billets|guichet automatique|retrait	0
🚮	icône Poubelle	corbeille|déchets|jeter	0
🚰	eau potable	eau du robinet|robinet	0
♿	symbole Accès handicapés	accès handicapés|fauteuil roulant|mobilité réduite	0
🚹	symbole Toilettes hommes	WC|homme|symbole Homme	0
🚺	symbole Toilettes femmes	WC|femme|symbole Femme	0
🚻	panneau Toilettes	WC	0
🚼	symbole Bébé	espace de change	0
🚾	WC	toilettes	0
🛂	contrôle des passeports	passeport	0
🛃	douane	douanes	0
🛄	retrait des bagages	arrivée|avion|aéroport|valise|voyage	0
🛅	consigne	bagages|casier|clé|valise	0
⚠️	symbole d’avertissement	attention|avertissement	0
🚸	traversée d’enfants	circulation|enfants|piétons|école	0
⛔	sens interdit	circulation|entrée interdite|interdiction|non|panneau	0
🚫	symbole d’interdiction	entrée interdite|interdiction|interdit	0
🚳	vélos interdits	bicyclette|interdiction|interdit|vélo	0
🚭	interdiction de fumer	cigarette barrée|interdit|interdit de fumer	0
🚯	dépôt d’ordures interdit	déchets|interdiction|ne pas jeter	0
🚱	eau non potable	imbuvable|interdiction|interdit|ne pas boire	0
🚷	interdit aux piétons	interdiction	0
📵	téléphones portables interdits	interdiction|interdit|portable|téléphone	0
🔞	18 ans et plus	dix-huit|interdiction|interdit|interdit aux mineurs|interdit aux moins de dix-huit ans|limite d’âge|majorité|mineur	0
☢️	radioactif	radioactivité|symbole	0
☣️	danger biologique	symbole	0
⬆️	flèche haut	direction|nord|sens	0
↗️	flèche haut droite	direction|nord-est|sens	0
➡️	flèche droite	direction|est|sens	0
↘️	flèche bas droite	direction|sens|sud-est	0
⬇️	flèche bas	direction|sens|sud	0
↙️	flèche bas gauche	direction|sens|sud-ouest	0
⬅️	flèche gauche	direction|ouest|sens	0
↖️	flèche haut gauche	direction|nord-ouest|sens	0
↕️	flèche haut bas	flèche dans les deux sens	0
↔️	flèche gauche droite		0
↩️	flèche courbe gauche		0
↪️	flèche courbe droite		0
⤴️	flèche courbe haut	flèche courbe vers la droite et le haut	0
⤵️	flèche courbe bas		0
🔃	flèches dans le sens horaire	actualiser|flèche|sens des aiguilles d’une montre|sens horaire|symbole Recharger	0
🔄	flèches dans le sens antihoraire	actualiser|flèche|retour|sens antihoraire|sens contraire des aiguilles d’une montre|sens horaire inverse|sens inverse des aiguilles d’une montre	0
🔙	flèche Retour	flèche vers la gauche	0
🔚	flèche Fin	flèche vers la gauche	0
🔛	flèche Activé	droite et gauche|flèche dans les deux sens	0
🔜	flèche Bientôt		0
🔝	flèche En haut	flèche vers le haut	0
🛐	lieu de culte	prier|religion	0
⚛️	symbole de l’atome	athée|atome	0
🕉️	om	hindou|religion	0
✡️	étoile de David	Juif|judaïsme|juif|juive|religion	0
☸️	roue du Dharma	bouddhisme|bouddhiste|religion|roue de dharma	0
☯️	yin yang	complémentaire|religion|tao|taoïsme	0
✝️	croix latine	chrétien|chrétienne|religion	0
☦️	croix orthodoxe	chrétien|chrétienne|religion	0
☪️	lune et étoile	islam|musulman|musulmane|ramadan|religion	0
☮️	symbole de paix	paix et amour|peace and love	0
🕎	chandelier à sept branches	Hanoucca|Hanoukka|candélabre|judaïsme|juif|juive|menora|menorah|religion	0
🔯	étoile à 6 branches	chance|judaïsme|juif|juive	0
🪯	khanda	deg tegh fateh|foi|khalsa|religion|sikh|sikhisme	3
♈	bélier zodiaque	astrologie|horoscope	0
♉	taureau	astrologie|horoscope|zodiaque	0
♊	gémeaux	astrologie|horoscope|zodiaque	0
♋	cancer	astrologie|crabe|horoscope|zodiaque	0
♌	lion	astrologie|horoscope|zodiaque	0
♍	vierge	astrologie|horoscope|zodiaque	0
♎	balance	astrologie|horoscope|justice|zodiaque	0
♏	scorpion zodiaque	astrologie|horoscope	0
♐	sagittaire	astrologie|horoscope|zodiaque	0
♑	capricorne	astrologie|chèvre|horoscope|zodiaque	0
♒	verseau	astrologie|eau|horoscope|zodiaque	0
♓	poissons	astrologie|horoscope|zodiaque	0
⛎	serpentaire	Ophiuchus|ophiuchus|serpent|zodiaque	0
🔀	bouton lecture aléatoire	flèche|flèches croisées|lecture aléatoire	0
🔁	bouton répétition	bouton répéter|flèche|flèches en cercle|répéter|sens des aiguilles d’une montre|sens horaire	0
🔂	bouton répétition de la piste	flèche|flèches en cercle avec n°1|répéter|répéter une fois|sens des aiguilles d’une montre|sens horaire	0
▶️	bouton lecture	droite|flèche|lire|triangle	0
⏩	bouton avance rapide	avance rapide|double flèche|flèche Avance rapide	0
⏭️	bouton piste suivante	bouton suivant|double flèche|piste suivante|scène suivante|suivant|triangle	0
⏯️	bouton lecture/pause	flèche|lecture|pause|triangle	0
◀️	bouton retour	flèche|gauche|triangle	0
⏪	bouton retour rapide	double flèche|flèche|flèche Retour rapide|retour rapide	0
⏮️	bouton piste précédente	bouton précédent|flèche|piste précédente|précédent|scène précédente|triangle	0
🔼	petit triangle haut	bouton haut|flèche	0
⏫	double flèche vers le haut	flèche double|flèche vers le haut|rapide	0
🔽	petit triangle bas	bouton bas|flèche	0
⏬	double flèche vers le bas	flèche double|flèche vers le bas|rapide	0
⏸️	bouton pause		0
⏹️	bouton stop	carré	0
⏺️	bouton enregistrer	cercle|enregistrement|point blanc	0
⏏️	bouton éjecter		0
🎦	cinéma	caméra|film	0
🔅	luminosité faible	brillance|lumière|soleil	0
🔆	luminosité élevée	brillance|lumière|soleil	0
📶	barres de réseau	communication|couverture|portable|réception|téléphone	0
🛜	sans fil	Wi-Fi|connexion|haut débit|hotspot|internet|ordinateur|routeur|réseau|smartphone|wifi|wlan	3
📳	mode vibreur	communication|portable|téléphone	0
📴	téléphone éteint	portable|éteindre	0
♀️	symbole de la femme		1
♂️	symbole de l’homme	homme	1
⚧️	symbole de la communauté transgenre		3
✖️	signe multiplier	*|annuler|croix noire|multiplication|non|x|×	0
➕	plus	+|addition|ajouter|arithmétique|mathématiques|signe Plus|signe plus|somme	0
➖	moins	-|arithmétique|mathématiques|signe Moins|signe moins|soustraction|soustraire|−	0
➗	signe diviser	algèbre|division|math|mathématique|mathématiques|÷	0
🟰	signe égal gras	mathématiques|réponse|égalité	3
♾️	infini	illimité|universel|éternité	2
‼️	double point d’exclamation	!|!!|exclamation|ponctuation|surprise	0
⁉️	points d’exclamation et d’interrogation	!|!?|?|exclamation|interrogation|point d’exclamation et d’interrogation|ponctuation|question|surprise	0
❓	point d’interrogation rouge	?|interrogation|point d’interrogation|ponctuation|question	0
❔	point d’interrogation blanc	?|interrogation|ponctuation|question	0
❕	point d’exclamation blanc	!|exclamation|ponctuation|surprise	0
❗	point d’exclamation rouge	!|exclamation|point d’exclamation|ponctuation	0
〰️	ligne ondulée	ponctuation|tiret|trait d’union ondulé|vague	0
💱	conversion de devise	argent|banque|change	0
💲	symbole dollar	argent|devise|espèces|payer	0
⚕️	caducée	Esculape|docteur|médecine|personnel	1
♻️	symbole Recyclage		0
⚜️	fleur de lys	blason|fleur de lis|reine|roi|royauté française	0
🔱	trident	Poséidon|ancre|bateau|fourche|mer	0
📛	badge nominatif	nom	0
🔰	symbole japonais de débutant	chevron|chevron jaune et vert|symbole japonais	0
⭕	cercle rouge	0|O|anneau|gros cercle|o	0
✅	bouton coché	OK|carré|coche|coche blanche|marque|oui|sélection|terminé|voilà|✓	0
☑️	case cochée	OK|bouton|carré|coche|oui|sélection|terminé|voilà|✓	0
✔️	coche	OK|coche noire|oui|sélection|terminé|voilà|✓	0
❌	croix	annuler|croix rouge|multiplication|multiplier|x|×	0
❎	bouton croix	multiplier|vert|x|×	0
➰	boucle	bouclette	0
➿	double boucle		0
〽️	alternance	symbole	0
✳️	astérisque huit branches	*|astérique|astérique huit branches|étoile	0
✴️	étoile huit branches	*|astérisque	0
❇️	éclat	*|briller|scintiller|étinceler|étincelle	0
©️	symbole copyright	c|droits d’auteur|propriété intellectuelle|©	0
®️	marque déposée	marque commerciale|r|®	0
™️	marque commerciale déposée	TM|marque déposée	0
🫟	éclaboussure	holi|peinture|tache	4
#️⃣	touches : #		0
*️⃣	touches : *		1
0️⃣	touches : 0	zéro	0
1️⃣	touches : 1	un	0
2️⃣	touches : 2	deux	0
3️⃣	touches : 3	trois	0
4️⃣	touches : 4	quatre	0
5️⃣	touches : 5	cinq	0
6️⃣	touches : 6	six	0
7️⃣	touches : 7	sept	0
8️⃣	touches : 8	huit	0
9️⃣	touches : 9	neuf	0
🔟	touches : 10		0
🔠	majuscules	ABCD|alphabet latin|lettres|lettres latines|saisie|saisie en lettres majuscules	0
🔡	minuscules	abcd|alphabet latin|lettre|lettres|lettres latines|saisie|saisie de lettres minuscules	0
🔢	saisie de chiffres	1234	0
🔣	saisie de symboles		0
🔤	alphabet latin	abc|lettres|saisie|saisie de lettres	0
🅰️	groupe sanguin A	groupe sanguin	0
🆎	groupe sanguin AB	groupe sanguin	0
🅱️	groupe sanguin B	groupe sanguin	0
🆑	bouton Effacer	CL|icône Effacer	0
🆒	bouton Cool	icône Cool	0
🆓	bouton Gratuit	icône Gratuit	0
ℹ️	source d’informations	guichet d’informations|i|informations	0
🆔	bouton Identifiant	ID|icône Identifiant	0
Ⓜ️	m encerclé	cercle	0
🆕	bouton Nouveau	icône Nouveau|nouveauté	0
🆖	bouton Pas bien	NG|bouton NG|interdit|mauvais	0
🅾️	groupe sanguin O	groupe sanguin	0
🆗	bouton OK	icône OK	0
🅿️	bouton P	panneau parking|parking	0
🆘	bouton SOS	au secours|icône SOS|à l’aide	0
🆙	bouton Vers le haut	icône Nouveauté|nouveau|nouveauté|up	0
🆚	bouton VS	contre|icône Contre|versus	0
🈁	bouton ici en japonais	idéogramme|idéogramme katakana ici	0
🈂️	bouton frais de service en japonais	frais de service|idéogramme katakana	0
🈷️	bouton montant mensuel en japonais	idéogramme|montant mensuel	0
🈶	bouton pas gratuit en japonais	idéogramme|pas gratuit|payant	0
🈯	bouton réservé en japonais	idéogramme	0
🉐	bouton bonne affaire en japonais	bonne affaire|idéogramme|idéogramme avantage	0
🈹	bouton réduction en japonais	idéogramme|rabais	0
🈚	bouton gratuit en japonais	idéogramme	0
🈲	bouton interdit en japonais	idéogramme|idéogramme interdit	0
🉑	bouton accepter en japonais	acceptable|idéogramme	0
🈸	bouton application en japonais	idéogramme|idéogramme appliquer	0
🈴	bouton note pour réussir en japonais	idéogramme|note de passage|note pour réussir	0
🈳	bouton chambres disponibles en japonais	chambres disponibles|idéogramme|idéogramme vide	0
㊗️	bouton félicitations en japonais	idéogramme	0
㊙️	bouton secret en japonais	idéogramme	0
🈺	bouton ouvert pour affaires en japonais	idéogramme|ouvert pour affaires	0
🈵	bouton complet en japonais	idéogramme|idéogramme plénitude	0
🔴	disque rouge	cercle|forme géométrique|géométrie|rond	0
🟠	disque orange	cercle|forme géométrique|géométrie|rond	2
🟡	disque jaune	cercle|forme géométrique|géométrie|rond	2
🟢	disque vert	cercle|forme géométrique|géométrie|rond	2
🔵	disque bleu	cercle|forme géométrique|géométrie|rond	0
🟣	disque violet	cercle|forme géométrique|géométrie|rond	2
🟤	disque marron	brun|cercle|disque brun|forme géométrique|géométrie|rond	2
⚫	disque noir	cercle|forme géométrique|géométrie|rond	0
⚪	disque blanc	cercle|forme géométrique|géométrie|rond	0
🟥	carré rouge	forme géométrique|géométrie	2
🟧	carré orange	forme géométrique|géométrie	2
🟨	carré jaune	forme géométrique|géométrie	2
🟩	carré vert	forme géométrique|géométrie	2
🟦	carré bleu	forme géométrique|géométrie	2
🟪	carré violet	forme géométrique|géométrie	2
🟫	carré marron	carré brun|forme géométrique|géométrie	2
⬛	grand carré noir	forme|forme géométrique|géométrie	0
⬜	grand carré blanc	forme|géométrie	0
◼️	carré moyen noir	forme|forme géométrique|géométrie	0
◻️	carré moyen blanc	forme|forme géométrique|géométrie	0
◾	carré petit moyen noir	forme|géométrie	0
◽	carré petit moyen blanc	forme|géométrie	0
▪️	petit carré noir	forme|forme géométrique|géométrie	0
▫️	petit carré blanc	forme|forme géométrique|géométrie	0
🔶	grand losange orange	forme géométrique|géométrie	0
🔷	grand losange bleu	forme géométrique|grand losange orange|géométrie	0
🔸	petit losange orange	forme géométrique|géométrie	0
🔹	petit losange bleu	forme géométrique|géométrie	0
🔺	triangle rouge pointant vers le haut	flèche|forme géométrique|géométrie|triangle haut|triangle rouge pointé vers le haut	0
🔻	triangle rouge pointant vers le bas	flèche|forme|géométrie|triangle bas|triangle rouge pointé vers le bas	0
💠	diamant avec un point	BD|bande dessinée|dessin|géométrie|géométrique|intérieur	0
🔘	bouton radio	forme|géométrie|géométrique|rond	0
🔳	carré blanc	bouton|forme|géométrie	0
🔲	carré noir	bouton|forme|géométrie	0
flags
🏁	drapeau à damier	course automobile|formule 1|ligne d’arrivée|sport automobile|vainqueur	0
🚩	drapeau triangulaire	drapeau rouge|fanion|golf	0
🎌	drapeaux croisés	japonais	0
🏴	drapeau noir	drapeau qui flotte au vent	0
🏳️	drapeau blanc	drapeau qui flotte au vent	0
🏳️‍🌈	drapeau arc-en-ciel	lgbt	1
🏳️‍⚧️	drapeau transgenre	blanc|bleu clair|rose	3
🏴‍☠️	drapeau de pirate	pillage|piller|trésor	2
🇦🇨	drapeau : Île de l’Ascension	AC	1
🇦🇩	drapeau : Andorre	AD	1
🇦🇪	drapeau : Émirats arabes unis	AE	1
🇦🇫	drapeau : Afghanistan	AF	1
🇦🇬	drapeau : Antigua-et-Barbuda	AG	1
🇦🇮	drapeau : Anguilla	AI	1
🇦🇱	drapeau : Albanie	AL	1
🇦🇲	drapeau : Arménie	AM	1
🇦🇴	drapeau : Angola	AO	1
🇦🇶	drapeau : Antarctique	AQ	1
🇦🇷	drapeau : Argentine	AR	1
🇦🇸	drapeau : Samoa américaines	AS	1
🇦🇹	drapeau : Autriche	AT	1
🇦🇺	drapeau : Australie	AU	1
🇦🇼	drapeau : Aruba	AW	1
🇦🇽	drapeau : Îles Åland	AX	1
🇦🇿	drapeau : Azerbaïdjan	AZ	1
🇧🇦	drapeau : Bosnie-Herzégovine	BA	1
🇧🇧	drapeau : Barbade	BB	1
🇧🇩	drapeau : Bangladesh	BD	1
🇧🇪	drapeau : Belgique	BE	1
🇧🇫	drapeau : Burkina Faso	BF	1
🇧🇬	drapeau : Bulgarie	BG	1
🇧🇭	drapeau : Bahreïn	BH	1
🇧🇮	drapeau : Burundi	BI	1
🇧🇯	drapeau : Bénin	BJ	1
🇧🇱	drapeau : Saint-Barthélemy	BL	1
🇧🇲	drapeau : Bermudes	BM	1
🇧🇳	drapeau : Brunei	BN	1
🇧🇴	drapeau : Bolivie	BO	1
🇧🇶	drapeau : Pays-Bas caribéens	BQ	1
🇧🇷	drapeau : Brésil	BR	1
🇧🇸	drapeau : Bahamas	BS	1
🇧🇹	drapeau : Bhoutan	BT	1
🇧🇻	drapeau : Île Bouvet	BV	1
🇧🇼	drapeau : Botswana	BW	1
🇧🇾	drapeau : Biélorussie	BY	1
🇧🇿	drapeau : Belize	BZ	1
🇨🇦	drapeau : Canada	CA	1
🇨🇨	drapeau : Îles Cocos	CC	1
🇨🇩	drapeau : Congo-Kinshasa	CD	1
🇨🇫	drapeau : République centrafricaine	CF	1
🇨🇬	drapeau : Congo-Brazzaville	CG	1
🇨🇭	drapeau : Suisse	CH	1
🇨🇮	drapeau : Côte d’Ivoire	CI	1
🇨🇰	drapeau : Îles Cook	CK	1
🇨🇱	drapeau : Chili	CL	1
🇨🇲	drapeau : Cameroun	CM	1
🇨🇳	drapeau : Chine	CN	0
🇨🇴	drapeau : Colombie	CO	1
🇨🇵	drapeau : Île Clipperton	CP	1
🇨🇶	drapeau : Sercq	CQ	4
🇨🇷	drapeau : Costa Rica	CR	1
🇨🇺	drapeau : Cuba	CU	1
🇨🇻	drapeau : Cap-Vert	CV	1
🇨🇼	drapeau : Curaçao	CW	1
🇨🇽	drapeau : Île Christmas	CX	1
🇨🇾	drapeau : Chypre	CY	1
🇨🇿	drapeau : Tchéquie	CZ	1
🇩🇪	drapeau : Allemagne	DE	0
🇩🇬	drapeau : Diego Garcia	DG	1
🇩🇯	drapeau : Djibouti	DJ	1
🇩🇰	drapeau : Danemark	DK	1
🇩🇲	drapeau : Dominique	DM	1
🇩🇴	drapeau : République dominicaine	DO	1
🇩🇿	drapeau : Algérie	DZ	1
🇪🇦	drapeau : Ceuta et Melilla	EA	1
🇪🇨	drapeau : Équateur	EC	1
🇪🇪	drapeau : Estonie	EE	1
🇪🇬	drapeau : Égypte	EG	1
🇪🇭	drapeau : Sahara occidental	EH	1
🇪🇷	drapeau : Érythrée	ER	1
🇪🇸	drapeau : Espagne	ES	0
🇪🇹	drapeau : Éthiopie	ET	1
🇪🇺	drapeau : Union européenne	EU	1
🇫🇮	drapeau : Finlande	FI	1
🇫🇯	drapeau : Fidji	FJ	1
🇫🇰	drapeau : Îles Malouines	FK	1
🇫🇲	drapeau : Micronésie	FM	1
🇫🇴	drapeau : Îles Féroé	FO	1
🇫🇷	drapeau : France	FR	0
🇬🇦	drapeau : Gabon	GA	1
🇬🇧	drapeau : Royaume-Uni	GB	0
🇬🇩	drapeau : Grenade	GD	1
🇬🇪	drapeau : Géorgie	GE	1
🇬🇫	drapeau : Guyane française	GF	1
🇬🇬	drapeau : Guernesey	GG	1
🇬🇭	drapeau : Ghana	GH	1
🇬🇮	drapeau : Gibraltar	GI	1
🇬🇱	drapeau : Groenland	GL	1
🇬🇲	drapeau : Gambie	GM	1
🇬🇳	drapeau : Guinée	GN	1
🇬🇵	drapeau : Guadeloupe	GP	1
🇬🇶	drapeau : Guinée équatoriale	GQ	1
🇬🇷	drapeau : Grèce	GR	1
🇬🇸	drapeau : Géorgie du Sud-et-les Îles Sandwich du Sud	GS	1
🇬🇹	drapeau : Guatemala	GT	1
🇬🇺	drapeau : Guam	GU	1
🇬🇼	drapeau : Guinée-Bissau	GW	1
🇬🇾	drapeau : Guyana	GY	1
🇭🇰	drapeau : R.A.S. chinoise de Hong Kong	HK	1
🇭🇲	drapeau : Îles Heard-et-MacDonald	HM	1
🇭🇳	drapeau : Honduras	HN	1
🇭🇷	drapeau : Croatie	HR	1
🇭🇹	drapeau : Haïti	HT	1
🇭🇺	drapeau : Hongrie	HU	1
🇮🇨	drapeau : Îles Canaries	IC	1
🇮🇩	drapeau : Indonésie	ID	1
🇮🇪	drapeau : Irlande	IE	1
🇮🇱	drapeau : Israël	IL	1
🇮🇲	drapeau : Île de Man	IM	1
🇮🇳	drapeau : Inde	IN	1
🇮🇴	drapeau : Territoire britannique de l’océan Indien	IO	1
🇮🇶	drapeau : Irak	IQ	1
🇮🇷	drapeau : Iran	IR	1
🇮🇸	drapeau : Islande	IS	1
🇮🇹	drapeau : Italie	IT	0
🇯🇪	drapeau : Jersey	JE	1
🇯🇲	drapeau : Jamaïque	JM	1
🇯🇴	drapeau : Jordanie	JO	1
🇯🇵	drapeau : Japon	JP	0
🇰🇪	drapeau : Kenya	KE	1
🇰🇬	drapeau : Kirghizstan	KG	1
🇰🇭	drapeau : Cambodge	KH	1
🇰🇮	drapeau : Kiribati	KI	1
🇰🇲	drapeau : Comores	KM	1
🇰🇳	drapeau : Saint-Christophe-et-Niévès	KN	1
🇰🇵	drapeau : Corée du Nord	KP	1
🇰🇷	drapeau : Corée du Sud	KR	0
🇰🇼	drapeau : Koweït	KW	1
🇰🇾	drapeau : Îles Caïmans	KY	1
🇰🇿	drapeau : Kazakhstan	KZ	1
🇱🇦	drapeau : Laos	LA	1
🇱🇧	drapeau : Liban	LB	1
🇱🇨	drapeau : Sainte-Lucie	LC	1
🇱🇮	drapeau : Liechtenstein	LI	1
🇱🇰	drapeau : Sri Lanka	LK	1
🇱🇷	drapeau : Liberia	LR	1
🇱🇸	drapeau : Lesotho	LS	1
🇱🇹	drapeau : Lituanie	LT	1
🇱🇺	drapeau : Luxembourg	LU	1
🇱🇻	drapeau : Lettonie	LV	1
🇱🇾	drapeau : Libye	LY	1
🇲🇦	drapeau : Maroc	MA	1
🇲🇨	drapeau : Monaco	MC	1
🇲🇩	drapeau : Moldavie	MD	1
🇲🇪	drapeau : Monténégro	ME	1
🇲🇫	drapeau : Saint-Martin	MF	1
🇲🇬	drapeau : Madagascar	MG	1
🇲🇭	drapeau : Îles Marshall	MH	1
🇲🇰	drapeau : Macédoine du Nord	MK	1
🇲🇱	drapeau : Mali	ML	1
🇲🇲	drapeau : Myanmar (Birmanie)	MM	1
🇲🇳	drapeau : Mongolie	MN	1
🇲🇴	drapeau : R.A.S. chinoise de Macao	MO	1
🇲🇵	drapeau : Îles Mariannes du Nord	MP	1
🇲🇶	drapeau : Martinique	MQ	1
🇲🇷	drapeau : Mauritanie	MR	1
🇲🇸	drapeau : Montserrat	MS	1
🇲🇹	drapeau : Malte	MT	1
🇲🇺	drapeau : Maurice	MU	1
🇲🇻	drapeau : Maldives	MV	1
🇲🇼	drapeau : Malawi	MW	1
🇲🇽	drapeau : Mexique	MX	1
🇲🇾	drapeau : Malaisie	MY	1
🇲🇿	drapeau : Mozambique	MZ	1
🇳🇦	drapeau : Namibie	NA	1
🇳🇨	drapeau : Nouvelle-Calédonie	NC	1
🇳🇪	drapeau : Niger	NE	1
🇳🇫	drapeau : Île Norfolk	NF	1
🇳🇬	drapeau : Nigeria	NG	1
🇳🇮	drapeau : Nicaragua	NI	1
🇳🇱	drapeau : Pays-Bas	NL	1
🇳🇴	drapeau : Norvège	NO	1
🇳🇵	drapeau : Népal	NP	1
🇳🇷	drapeau : Nauru	NR	1
🇳🇺	drapeau : Niue	NU	1
🇳🇿	drapeau : Nouvelle-Zélande	NZ	1
🇴🇲	drapeau : Oman	OM	1
🇵🇦	drapeau : Panama	PA	1
🇵🇪	drapeau : Pérou	PE	1
🇵🇫	drapeau : Polynésie française	PF	1
🇵🇬	drapeau : Papouasie-Nouvelle-Guinée	PG	1
🇵🇭	drapeau : Philippines	PH	1
🇵🇰	drapeau : Pakistan	PK	1
🇵🇱	drapeau : Pologne	PL	1
🇵🇲	drapeau : Saint-Pierre-et-Miquelon	PM	1
🇵🇳	drapeau : Îles Pitcairn	PN	1
🇵🇷	drapeau : Porto Rico	PR	1
🇵🇸	drapeau : Territoires palestiniens	PS	1
🇵🇹	drapeau : Portugal	PT	1
🇵🇼	drapeau : Palaos	PW	1
🇵🇾	drapeau : Paraguay	PY	1
🇶🇦	drapeau : Qatar	QA	1
🇷🇪	drapeau : La Réunion	RE	1
🇷🇴	drapeau : Roumanie	RO	1
🇷🇸	drapeau : Serbie	RS	1
🇷🇺	drapeau : Russie	RU	0
🇷🇼	drapeau : Rwanda	RW	1
🇸🇦	drapeau : Arabie saoudite	SA	1
🇸🇧	drapeau : Îles Salomon	SB	1
🇸🇨	drapeau : Seychelles	SC	1
🇸🇩	drapeau : Soudan	SD	1
🇸🇪	drapeau : Suède	SE	1
🇸🇬	drapeau : Singapour	SG	1
🇸🇭	drapeau : Sainte-Hélène	SH	1
🇸🇮	drapeau : Slovénie	SI	1
🇸🇯	drapeau : Svalbard et Jan Mayen	SJ	1
🇸🇰	drapeau : Slovaquie	SK	1
🇸🇱	drapeau : Sierra Leone	SL	1
🇸🇲	drapeau : Saint-Marin	SM	1
🇸🇳	drapeau : Sénégal	SN	1
🇸🇴	drapeau : Somalie	SO	1
🇸🇷	drapeau : Suriname	SR	1
🇸🇸	drapeau : Soudan du Sud	SS	1
🇸🇹	drapeau : Sao Tomé-et-Principe	ST	1
🇸🇻	drapeau : Salvador	SV	1
🇸🇽	drapeau : Saint-Martin (partie néerlandaise)	SX	1
🇸🇾	drapeau : Syrie	SY	1
🇸🇿	drapeau : Eswatini	SZ	1
🇹🇦	drapeau : Tristan da Cunha	TA	1
🇹🇨	drapeau : Îles Turques-et-Caïques	TC	1
🇹🇩	drapeau : Tchad	TD	1
🇹🇫	drapeau : Terres australes françaises	TF	1
🇹🇬	drapeau : Togo	TG	1
🇹🇭	drapeau : Thaïlande	TH	1
🇹🇯	drapeau : Tadjikistan	TJ	1
🇹🇰	drapeau : Tokelau	TK	1
🇹🇱	drapeau : Timor oriental	TL	1
🇹🇲	drapeau : Turkménistan	TM	1
🇹🇳	drapeau : Tunisie	TN	1
🇹🇴	drapeau : Tonga	TO	1
🇹🇷	drapeau : Turquie	TR	1
🇹🇹	drapeau : Trinité-et-Tobago	TT	1
🇹🇻	drapeau : Tuvalu	TV	1
🇹🇼	drapeau : Taïwan	TW	1
🇹🇿	drapeau : Tanzanie	TZ	1
🇺🇦	drapeau : Ukraine	UA	1
🇺🇬	drapeau : Ouganda	UG	1
🇺🇲	drapeau : Îles mineures éloignées des États-Unis	UM	1
🇺🇳	drapeau : Nations Unies	UN	1
🇺🇸	drapeau : États-Unis	US	0
🇺🇾	drapeau : Uruguay	UY	1
🇺🇿	drapeau : Ouzbékistan	UZ	1
🇻🇦	drapeau : État de la Cité du Vatican	VA	1
🇻🇨	drapeau : Saint-Vincent-et-les Grenadines	VC	1
🇻🇪	drapeau : Venezuela	VE	1
🇻🇬	drapeau : Îles Vierges britanniques	VG	1
🇻🇮	drapeau : Îles Vierges des États-Unis	VI	1
🇻🇳	drapeau : Viêt Nam	VN	1
🇻🇺	drapeau : Vanuatu	VU	1
🇼🇫	drapeau : Wallis-et-Futuna	WF	1
🇼🇸	drapeau : Samoa	WS	1
🇽🇰	drapeau : Kosovo	XK	1
🇾🇪	drapeau : Yémen	YE	1
🇾🇹	drapeau : Mayotte	YT	1
🇿🇦	drapeau : Afrique du Sud	ZA	1
🇿🇲	drapeau : Zambie	ZM	1
🇿🇼	drapeau : Zimbabwe	ZW	1
🏴󠁧󠁢󠁥󠁮󠁧󠁿	drapeau : Angleterre	gbeng	1
🏴󠁧󠁢󠁳󠁣󠁴󠁿	drapeau : Écosse	gbsct	1
🏴󠁧󠁢󠁷󠁬󠁳󠁿	drapeau : Pays de Galles	gbwls	1`
