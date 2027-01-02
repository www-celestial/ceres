// emoji-en.js: the emoji of web.Emojis("en") and web.EmojiButton(..., lang = "en"): 1914 emoji, with their names and
// keywords in English, from emojibase-data 18.0.0 (https://github.com/milesj/emojibase, https://www.npmjs.com/package/emojibase-data,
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
😀	grinning face	cheerful|cheery|grin|happy|laugh|nice|smile|smiling|teeth	0
😃	grinning face with big eyes	awesome|grin|happy|mouth|open|smile|smiling|teeth|yay	0
😄	grinning face with smiling eyes	eye|grin|happy|laugh|lol|mouth|open|smile	0
😁	beaming face with smiling eyes	eye|grin|grinning|happy|nice|smile|teeth	0
😆	grinning squinting face	closed|eyes|haha|hahaha|happy|laugh|lol|mouth|open|rofl|smile|smiling	0
😅	grinning face with sweat	cold|dejected|excited|mouth|nervous|open|smile|smiling|stress|stressed	0
🤣	rolling on the floor laughing	crying|face|funny|haha|happy|hehe|hilarious|joy|laugh|lmao|lol|rofl|roflmao|tear	1
😂	face with tears of joy	crying|feels|funny|haha|happy|hehe|hilarious|laugh|lmao|lol|rofl|roflmao|tear	0
🙂	slightly smiling face	happy|smile	0
🙃	upside-down face	hehe|smile	0
🫠	melting face	disappear|dissolve|embarrassed|haha|heat|hot|liquid|lol|melt|sarcasm|sarcastic	3
😉	winking face	flirt|heartbreaker|sexy|slide|tease|wink|winks	0
😊	smiling face with smiling eyes	blush|eye|glad|satisfied|smile	0
😇	smiling face with halo	angel|angelic|angels|blessed|fairy|fairytale|fantasy|happy|innocent|peaceful|smile|spirit|tale	0
🥰	smiling face with hearts	3|adore|crush|heart|ily|love|romance|smile|you	2
😍	smiling face with heart-eyes	143|bae|eye|feels|hearts|ily|kisses|love|romance|romantic|smile|xoxo	0
🤩	star-struck	excited|eyes|face|grinning|smile|star|starry-eyed|wow	1
😘	face blowing a kiss	adorbs|bae|flirt|heart|ily|love|lover|miss|muah|romantic|smooch|xoxo|you	0
😗	kissing face	143|date|dating|flirt|ily|kiss|love|smooch|smooches|xoxo|you	0
☺️	smiling face	happy|outlined|relaxed|smile	0
😚	kissing face with closed eyes	143|bae|blush|date|dating|eye|flirt|ily|kisses|smooches|xoxo	0
😙	kissing face with smiling eyes	143|closed|date|dating|eye|flirt|ily|kiss|kisses|love|night|smile	0
🥲	smiling face with tear	glad|grateful|happy|joy|pain|proud|relieved|smile|smiley|touched	3
😋	face savoring food	delicious|eat|full|hungry|savor|smile|smiling|tasty|um|yum|yummy	0
😛	face with tongue	awesome|cool|nice|party|stuck-out|sweet	0
😜	winking face with tongue	crazy|epic|eye|funny|joke|loopy|nutty|party|stuck-out|wacky|weirdo|wink|yolo	0
🤪	zany face	crazy|eye|eyes|goofy|large|small	1
😝	squinting face with tongue	closed|eye|eyes|gross|horrible|omg|stuck-out|taste|whatever|yolo	0
🤑	money-mouth face	money|mouth|paid	0
🤗	smiling face with open hands	hug|hugging	0
🤭	face with hand over mouth	giggle|giggling|oops|realization|secret|shock|sudden|surprise|whoops	1
🫢	face with open eyes and hand over mouth	amazement|awe|disbelief|embarrass|gasp|omg|quiet|scared|shock|surprise	3
🫣	face with peeking eye	captivated|embarrass|hide|hiding|peek|peep|scared|shy|stare	3
🤫	shushing face	quiet|shh|shush	1
🤔	thinking face	chin|consider|hmm|ponder|pondering|wondering	0
🫡	saluting face	OK|good|luck|ma’am|respect|salute|sir|troops|yes	3
🤐	zipper-mouth face	keep|mouth|quiet|secret|shut|zip|zipper	0
🤨	face with raised eyebrow	disapproval|disbelief|distrust|emoji|hmm|mild|skeptic|skeptical|skepticism|surprise|what	1
😐	neutral face	awkward|blank|deadpan|expressionless|fine|jealous|meh|oh|shade|straight|unamused|unhappy|unimpressed|whatever	0
😑	expressionless face	awkward|dead|fine|inexpressive|jealous|meh|not|oh|omg|straight|uh|unhappy|unimpressed|whatever	0
😶	face without mouth	awkward|blank|expressionless|mouthless|mute|quiet|secret|silence|silent|speechless	0
🫥	dotted line face	depressed|disappear|hidden|hide|introvert|invisible|meh|whatever|wtv	3
😶‍🌫️	face in clouds	absentminded|fog|head	3
😏	smirking face	boss|dapper|flirt|homie|kidding|leer|shade|slick|sly|smirk|smug|snicker|suave|suspicious|swag	0
😒	unamused face	...|bored|fine|jealous|jel|jelly|pissed|smh|ugh|uhh|unhappy|weird|whatever	0
🙄	face with rolling eyes	eyeroll|shade|ugh|whatever	0
😬	grimacing face	awk|awkward|dentist|grimace|grinning|smile|smiling	0
😮‍💨	face exhaling	blow|blowing|exhale|exhausted|gasp|groan|relief|sigh|smiley|smoke|whisper|whistle	3
🤥	lying face	liar|lie|pinocchio	1
🫨	shaking face	crazy|daze|earthquake|omg|panic|shock|surprise|vibrate|whoa|wow	3
🙂‍↔️	head shaking horizontally	no|shake	3
🙂‍↕️	head shaking vertically	nod|yes	3
😌	relieved face	calm|peace|relief|zen	0
😔	pensive face	awful|bored|dejected|died|disappointed|losing|lost|sad|sucks	0
😪	sleepy face	crying|good|night|sad|sleep|sleeping|tired	0
🤤	drooling face		1
😴	sleeping face	bed|bedtime|good|goodnight|nap|night|sleep|tired|whatever|yawn|zzz	0
🫩	face with bags under eyes	bored|exhausted|fatigued|late|sleepy|tired|weary	4
😷	face with medical mask	cold|dentist|dermatologist|doctor|dr|germs|medicine|sick	0
🤒	face with thermometer	ill|sick	0
🤕	face with head-bandage	bandage|hurt|injury|ouch	0
🤢	nauseated face	gross|nasty|sick|vomit	1
🤮	face vomiting	barf|ew|gross|puke|sick|spew|throw|up|vomit	1
🤧	sneezing face	fever|flu|gesundheit|sick|sneeze	1
🥵	hot face	dying|feverish|heat|panting|red-faced|stroke|sweating|tongue	2
🥶	cold face	blue|blue-faced|freezing|frostbite|icicles|subzero|teeth	2
🥴	woozy face	dizzy|drunk|eyes|intoxicated|mouth|tipsy|uneven|wavy	2
😵	face with crossed-out eyes	dead|dizzy|feels|knocked|out|sick|tired	0
😵‍💫	face with spiral eyes	confused|dizzy|hypnotized|omg|smiley|trouble|whoa|woah|woozy	3
🤯	exploding head	blown|explode|mind|mindblown|no|shocked|way	1
🤠	cowboy hat face	cowgirl	1
🥳	partying face	bday|birthday|celebrate|celebration|excited|happy|hat|hooray|horn|party	2
🥸	disguised face	disguise|eyebrow|glasses|incognito|moustache|mustache|nose|person|spy|tache|tash	3
😎	smiling face with sunglasses	awesome|beach|bright|bro|chilling|cool|rad|relaxed|shades|slay|smile|style|swag|win	0
🤓	nerd face	brainy|clever|expert|geek|gifted|glasses|intelligent|smart	0
🧐	face with monocle	classy|fancy|rich|stuffy|wealthy	1
😕	confused face	befuddled|confusing|dunno|frown|hm|meh|not|sad|sorry|sure	0
🫤	face with diagonal mouth	confused|confusion|disappointed|doubt|doubtful|frustrated|frustration|meh|skeptical|unsure|whatever|wtv	3
😟	worried face	anxious|butterflies|nerves|nervous|sad|stress|stressed|surprised|worry	0
🙁	slightly frowning face	frown|sad	0
☹️	frowning face	frown|sad	0
😮	face with open mouth	believe|forgot|omg|shocked|surprised|sympathy|unbelievable|unreal|whoa|wow|you	0
😯	hushed face	epic|omg|stunned|surprised|whoa|woah	0
😲	astonished face	cost|no|omg|shocked|totally|way	0
😳	flushed face	amazed|awkward|crazy|dazed|dead|disbelief|embarrassed|geez|heat|hot|impressed|jeez|what|wow	0
🫪	distorted face	anxiety|bloated|panic|shocked|surprised|vulnerable	4
🥺	pleading face	begging|big|eyes|mercy|not|please|pretty|puppy|sad|why	2
🥹	face holding back tears	admiration|aww|cry|embarrassed|feelings|grateful|gratitude|joy|please|proud|resist|sad	3
😦	frowning face with open mouth	caught|frown|guard|scared|scary|surprise|what|wow	0
😧	anguished face	forgot|scared|scary|stressed|surprise|unhappy|what|wow	0
😨	fearful face	afraid|anxious|blame|fear|scared|worried	0
😰	anxious face with sweat	blue|cold|eek|mouth|nervous|open|rushed|scared|yikes	0
😥	sad but relieved face	anxious|call|close|complicated|disappointed|not|sweat|time|whew	0
😢	crying face	awful|cry|feels|miss|sad|tear|triste|unhappy	0
😭	loudly crying face	bawling|cry|sad|sob|tear|tears|unhappy	0
😱	face screaming in fear	epic|fearful|munch|scared|scream|screamer|shocked|surprised|woah	0
😖	confounded face	annoyed|confused|cringe|distraught|feels|frustrated|mad|sad	0
😣	persevering face	concentrate|concentration|focus|headache|persevere	0
😞	disappointed face	awful|blame|dejected|fail|losing|sad|unhappy	0
😓	downcast face with sweat	close|cold|feels|headache|nervous|sad|scared|yikes	0
😩	weary face	crying|fail|feels|hungry|mad|nooo|sad|sleepy|tired|unhappy	0
😫	tired face	cost|feels|nap|sad|sneeze	0
🥱	yawning face	bedtime|bored|goodnight|nap|night|sleep|sleepy|tired|whatever|yawn|zzz	2
😤	face with steam from nose	anger|angry|feels|fume|fuming|furious|fury|mad|triumph|unhappy|won	0
😡	enraged face	anger|angry|feels|mad|maddening|pouting|rage|red|shade|unhappy|upset	0
😠	angry face	anger|blame|feels|frustrated|mad|maddening|rage|shade|unhappy|upset	0
🤬	face with symbols on mouth	censor|cursing|cussing|mad|pissed|swearing	1
😈	smiling face with horns	demon|devil|evil|fairy|fairytale|fantasy|purple|shade|smile|tale	0
👿	angry face with horns	demon|devil|evil|fairy|fairytale|fantasy|imp|mischievous|purple|shade|tale	0
💀	skull	body|dead|death|face|fairy|fairytale|i’m|lmao|monster|tale|yolo	0
☠️	skull and crossbones	bone|dead|death|face|monster	0
💩	pile of poo	bs|comic|doo|dung|face|fml|monster|poop|smelly|smh|stink|stinks|stinky|turd	0
🤡	clown face		1
👹	ogre	creature|devil|face|fairy|fairytale|fantasy|mask|monster|scary|tale	0
👺	goblin	angry|creature|face|fairy|fairytale|fantasy|mask|mean|monster|tale	0
👻	ghost	boo|creature|excited|face|fairy|fairytale|fantasy|halloween|haunting|monster|scary|silly|tale	0
👽	alien	creature|extraterrestrial|face|fairy|fairytale|fantasy|monster|space|tale|ufo	0
👾	alien monster	creature|extraterrestrial|face|fairy|fairytale|fantasy|game|gamer|games|pixelated|space|tale|ufo	0
🤖	robot	face|monster	0
😺	grinning cat	animal|face|mouth|open|smile|smiling	0
😸	grinning cat with smiling eyes	animal|eye|face|grin|smile	0
😹	cat with tears of joy	animal|face|laugh|laughing|lol|tear	0
😻	smiling cat with heart-eyes	animal|eye|face|heart|love|smile	0
😼	cat with wry smile	animal|face|ironic	0
😽	kissing cat	animal|closed|eye|eyes|face|kiss	0
🙀	weary cat	animal|face|oh|surprised	0
😿	crying cat	animal|cry|face|sad|tear	0
😾	pouting cat	animal|face	0
🙈	see-no-evil monkey	embarrassed|evil|face|forbidden|forgot|gesture|hide|no|omg|prohibited|scared|secret|smh|watch	0
🙉	hear-no-evil monkey	animal|ears|evil|face|forbidden|gesture|hear|listen|no|not|prohibited|secret|shh|tmi	0
🙊	speak-no-evil monkey	animal|evil|face|forbidden|gesture|no|not|oops|prohibited|quiet|secret|speak|stealth	0
💌	love letter	heart|mail|romance|valentine	0
💘	heart with arrow	143|adorbs|cupid|date|emotion|ily|love|romance|valentine	0
💝	heart with ribbon	143|anniversary|emotion|ily|kisses|valentine|xoxo	0
💖	sparkling heart	143|emotion|excited|good|ily|kisses|morning|night|sparkle|xoxo	0
💗	growing heart	143|emotion|excited|heartpulse|ily|kisses|muah|nervous|pulse|xoxo	0
💓	beating heart	143|cardio|emotion|heartbeat|ily|love|pulsating|pulse	0
💞	revolving hearts	143|adorbs|anniversary|emotion|heart	0
💕	two hearts	143|anniversary|date|dating|emotion|heart|ily|kisses|love|loving|xoxo	0
💟	heart decoration	143|emotion|hearth|purple|white	0
❣️	heart exclamation	bang|heavy|mark|punctuation	0
💔	broken heart	break|crushed|emotion|heartbroken|lonely|sad	0
❤️‍🔥	heart on fire	burn|love|lust|sacred	3
❤️‍🩹	mending heart	healthier|improving|recovering|recuperating|well	3
❤️	red heart	emotion|love	0
🩷	pink heart	143|adorable|cute|emotion|ily|like|love|special|sweet	3
🧡	orange heart	143	1
💛	yellow heart	143|cardiac|emotion|ily|love	0
💚	green heart	143|emotion|ily|love|romantic	0
💙	blue heart	143|emotion|ily|love|romance	0
🩵	light blue heart	143|cute|cyan|emotion|ily|like|love|sky|special|teal	3
💜	purple heart	143|bestest|emotion|ily|love	0
🤎	brown heart	143	2
🖤	black heart	evil|wicked	1
🩶	grey heart	143|emotion|gray|ily|love|silver|slate|special	3
🤍	white heart	143	2
💋	kiss mark	dating|emotion|heart|kissing|lips|romance|sexy	0
💯	hundred points	100|TRUE|a+|agree|clearly|definitely|faithful|fleek|full|keep|perfect|point|score|truth|yup	0
💢	anger symbol	angry|comic|mad|upset	0
🫯	fight cloud	argument|brawl|debate|disagreement|ruckus|wrestle	4
💥	collision	bomb|boom|collide|comic|explode	0
💫	dizzy	comic|shining|shooting|star|stars	0
💦	sweat droplets	comic|drip|droplet|drops|splashing|squirt|water|wet|work|workout	0
💨	dashing away	cloud|comic|dash|fart|fast|go|gone|gotta|running|smoke	0
🕳️	hole		0
💬	speech balloon	bubble|comic|dialog|message|sms|talk|text|typing	0
👁️‍🗨️	eye in speech bubble	balloon|witness	1
🗨️	left speech bubble	balloon|dialog	1
🗯️	right anger bubble	angry|balloon|mad	0
💭	thought balloon	bubble|cartoon|cloud|comic|daydream|decisions|dream|idea|invent|invention|realize|think|thoughts|wonder	0
💤	ZZZ	comic|good|goodnight|night|sleep|sleeping|sleepy|tired	0
people
👋	waving hand	bye|cya|g2g|greetings|gtg|hello|hey|hi|later|outtie|ttfn|ttyl|wave|yo|you	0	1
🤚	raised back of hand	backhand	1	1
🖐️	hand with fingers splayed	finger|raised|stop	0	1
✋	raised hand	5|five|high|stop	0	1
🖖	vulcan salute	finger|hand|hands	0	1
🫱	rightwards hand	handshake|hold|reach|right|rightward|shake	3	1
🫲	leftwards hand	handshake|hold|left|leftward|reach|shake	3	1
🫳	palm down hand	dismiss|drop|dropped|pick|shoo|up	3	1
🫴	palm up hand	beckon|catch|come|hold|know|lift|me|offer|tell	3	1
🫷	leftwards pushing hand	block|five|halt|high|hold|leftward|pause|push|refuse|slap|stop|wait	3	1
🫸	rightwards pushing hand	block|five|halt|high|hold|pause|push|refuse|rightward|slap|stop|wait	3	1
👌	OK hand	awesome|bet|dope|fleek|fosho|got|gotcha|legit|okay|pinch|rad|sure|sweet|three	0	1
🤌	pinched fingers	gesture|hand|hold|huh|interrogation|patience|relax|sarcastic|ugh|what|zip	3	1
🤏	pinching hand	amount|bit|fingers|little|small|sort	2	1
✌️	victory hand	peace|v	0	1
🤞	crossed fingers	cross|finger|hand|luck	1	1
🫰	hand with index finger and thumb crossed	<3|expensive|heart|love|money|snap	3	1
🤟	love-you gesture	ILY|fingers|hand|love|three|you	1	1
🤘	sign of the horns	finger|hand|rock-on	0	1
🤙	call me hand	Shaka|hang|loose	1	1
👈	backhand index pointing left	finger|hand|point	0	1
👉	backhand index pointing right	finger|hand|point	0	1
👆	backhand index pointing up	finger|hand|point	0	1
🖕	middle finger	hand	0	1
👇	backhand index pointing down	finger|hand|point	0	1
☝️	index pointing up	finger|hand|point|this	0	1
🫵	index pointing at the viewer	finger|hand|poke|you	3	1
👍	thumbs up	+1|good|hand|like|thumb|yes	0	1
👎	thumbs down	-1|bad|dislike|good|hand|no|nope|thumb	0	1
✊	raised fist	clenched|hand|punch|solidarity	0	1
👊	oncoming fist	absolutely|agree|boom|bro|bruh|bump|clenched|correct|hand|knuckle|pound|punch|rock|ttyl	0	1
🤛	left-facing fist	leftwards	1	1
🤜	right-facing fist	rightwards	1	1
👏	clapping hands	applause|approval|awesome|clap|congrats|congratulations|excited|good|great|hand|homie|job|nice|prayed|well|yay	0	1
🙌	raising hands	celebration|gesture|hand|hooray|praise|raised	0	1
🫶	heart hands	<3|love|you	3	1
👐	open hands	hand|hug|jazz|swerve	0	1
🤲	palms up together	cupped|dua|hands|pray|prayer|wish	1	1
🤝	handshake	agreement|deal|hand|meeting|shake	1	1
🙏	folded hands	appreciate|ask|beg|blessed|bow|cmon|five|gesture|hand|high|please|pray|thanks|thx	0	1
✍️	writing hand	write	0	1
💅	nail polish	bored|care|cosmetics|done|makeup|manicure|whatever	0	1
🤳	selfie	camera|phone	1	1
💪	flexed biceps	arm|beast|bench|bodybuilder|bro|curls|flex|gains|gym|jacked|muscle|press|ripped|strong|weightlift	0	1
🦾	mechanical arm	accessibility|prosthetic	2
🦿	mechanical leg	accessibility|prosthetic	2
🦵	leg	bent|foot|kick|knee|limb	2	1
🦶	foot	ankle|feet|kick|stomp	2	1
👂	ear	body|ears|hear|hearing|listen|listening|sound	0	1
🦻	ear with hearing aid	accessibility|hard	2	1
👃	nose	body|noses|nosey|odor|smell|smells	0	1
🧠	brain	intelligent|smart	1
🫀	anatomical heart	beat|cardiology|heartbeat|organ|pulse|real|red	3
🫁	lungs	breath|breathe|exhalation|inhalation|lung|organ|respiration	3
🦷	tooth	dentist|pearly|teeth|white	2
🦴	bone	bones|dog|skeleton|wishbone	2
👀	eyes	body|eye|face|googly|look|looking|omg|peep|see|seeing	0
👁️	eye	1|body|one	0
👅	tongue	body|lick|slurp	0
👄	mouth	beauty|body|kiss|kissing|lips|lipstick	0
🫦	biting lip	anxious|bite|fear|flirt|flirting|kiss|lipstick|nervous|sexy|uncomfortable|worried|worry	3
👶	baby	babies|children|goo|infant|newborn|pregnant|young	0	1
🧒	child	bright-eyed|grandchild|kid|young|younger	1	1
👦	boy	bright-eyed|child|grandson|kid|son|young|younger	0	1
👧	girl	Virgo|bright-eyed|child|daughter|granddaughter|kid|young|younger|zodiac	0	1
🧑	person	adult	1	1
👱	person: blond hair	blond-haired|human|person	0	1
👨	man	adult|bro	0	1
🧔	person: beard	bearded|person|whiskers	1	1
🧔‍♂️	man: beard	bearded|man|whiskers	3	1
🧔‍♀️	woman: beard	bearded|whiskers|woman	3	1
👨‍🦰	man: red hair	adult|bro|man|red hair	2	1
👨‍🦱	man: curly hair	adult|bro|curly hair|man	2	1
👨‍🦳	man: white hair	adult|bro|man|white hair	2	1
👨‍🦲	man: bald	adult|bro|man	2	1
👩	woman	adult|lady	0	1
👩‍🦰	woman: red hair	adult|lady|red hair|woman	2	1
🧑‍🦰	person: red hair	adult|person|red hair	2	1
👩‍🦱	woman: curly hair	adult|curly hair|lady|woman	2	1
🧑‍🦱	person: curly hair	adult|curly hair|person	2	1
👩‍🦳	woman: white hair	adult|lady|white hair|woman	2	1
🧑‍🦳	person: white hair	adult|person|white hair	2	1
👩‍🦲	woman: bald	adult|lady|woman	2	1
🧑‍🦲	person: bald	adult|person	2	1
👱‍♀️	woman: blond hair	blond-haired|blonde|woman	1	1
👱‍♂️	man: blond hair	blond-haired|man	1	1
🧓	older person	adult|elderly|grandparent|old|wise	1	1
👴	old man	adult|bald|elderly|gramps|grandfather|grandpa|wise	0	1
👵	old woman	adult|elderly|grandma|grandmother|granny|lady|wise	0	1
🙍	person frowning	annoyed|disappointed|disgruntled|disturbed|frown|frustrated|gesture|irritated|upset	0	1
🙍‍♂️	man frowning	annoyed|disappointed|disgruntled|disturbed|frown|frustrated|gesture|irritated|upset	1	1
🙍‍♀️	woman frowning	annoyed|disappointed|disgruntled|disturbed|frown|frustrated|gesture|irritated|upset	1	1
🙎	person pouting	disappointed|downtrodden|frown|grimace|scowl|sulk|upset|whine	0	1
🙎‍♂️	man pouting	disappointed|downtrodden|frown|grimace|scowl|sulk|upset|whine	1	1
🙎‍♀️	woman pouting	disappointed|downtrodden|frown|grimace|scowl|sulk|upset|whine	1	1
🙅	person gesturing NO	forbidden|gesture|hand|not|prohibit	0	1
🙅‍♂️	man gesturing NO	forbidden|gesture|hand|not|prohibit	1	1
🙅‍♀️	woman gesturing NO	forbidden|gesture|hand|not|prohibit	1	1
🙆	person gesturing OK	exercise|gesture|hand|omg	0	1
🙆‍♂️	man gesturing OK	exercise|gesture|hand|omg	1	1
🙆‍♀️	woman gesturing OK	exercise|gesture|hand|omg	1	1
💁	person tipping hand	fetch|flick|flip|gossip|sarcasm|sarcastic|sassy|seriously|whatever	0	1
💁‍♂️	man tipping hand	fetch|flick|flip|gossip|sarcasm|sarcastic|sassy|seriously|whatever	1	1
💁‍♀️	woman tipping hand	fetch|flick|flip|gossip|sarcasm|sarcastic|sassy|seriously|whatever	1	1
🙋	person raising hand	gesture|here|know|me|pick|question|raise	0	1
🙋‍♂️	man raising hand	gesture|here|know|me|pick|question|raise	1	1
🙋‍♀️	woman raising hand	gesture|here|know|me|pick|question|raise	1	1
🧏	deaf person	accessibility|ear|gesture|hear	2	1
🧏‍♂️	deaf man	accessibility|ear|gesture|hear	2	1
🧏‍♀️	deaf woman	accessibility|ear|gesture|hear	2	1
🙇	person bowing	apology|ask|beg|bow|favor|forgive|gesture|meditate|meditation|pity|regret|sorry	0	1
🙇‍♂️	man bowing	apology|ask|beg|bow|favor|forgive|gesture|meditate|meditation|pity|regret|sorry	1	1
🙇‍♀️	woman bowing	apology|ask|beg|bow|favor|forgive|gesture|meditate|meditation|pity|regret|sorry	1	1
🤦	person facepalming	again|bewilder|disbelief|exasperation|facepalm|no|not|oh|omg|shock|smh	1	1
🤦‍♂️	man facepalming	again|bewilder|disbelief|exasperation|facepalm|no|not|oh|omg|shock|smh	1	1
🤦‍♀️	woman facepalming	again|bewilder|disbelief|exasperation|facepalm|no|not|oh|omg|shock|smh	1	1
🤷	person shrugging	doubt|dunno|guess|idk|ignorance|indifference|knows|maybe|shrug|whatever|who	1	1
🤷‍♂️	man shrugging	doubt|dunno|guess|idk|ignorance|indifference|knows|maybe|shrug|whatever|who	1	1
🤷‍♀️	woman shrugging	doubt|dunno|guess|idk|ignorance|indifference|knows|maybe|shrug|whatever|who	1	1
🧑‍⚕️	health worker	doctor|healthcare|nurse|therapist	2	1
👨‍⚕️	man health worker	doctor|healthcare|nurse|therapist	1	1
👩‍⚕️	woman health worker	doctor|healthcare|nurse|therapist	1	1
🧑‍🎓	student	graduate	2	1
👨‍🎓	man student	graduate	1	1
👩‍🎓	woman student	graduate	1	1
🧑‍🏫	teacher	instructor|lecturer|professor	2	1
👨‍🏫	man teacher	instructor|lecturer|professor	1	1
👩‍🏫	woman teacher	instructor|lecturer|professor	1	1
🧑‍⚖️	judge	justice|law|scales	2	1
👨‍⚖️	man judge	justice|law|scales	1	1
👩‍⚖️	woman judge	justice|law|scales	1	1
🧑‍🌾	farmer	gardener|rancher	2	1
👨‍🌾	man farmer	gardener|rancher	1	1
👩‍🌾	woman farmer	gardener|rancher	1	1
🧑‍🍳	cook	chef	2	1
👨‍🍳	man cook	chef	1	1
👩‍🍳	woman cook	chef	1	1
🧑‍🔧	mechanic	electrician|plumber|tradesperson	2	1
👨‍🔧	man mechanic	electrician|plumber|tradesperson	1	1
👩‍🔧	woman mechanic	electrician|plumber|tradesperson	1	1
🧑‍🏭	factory worker	assembly|industrial	2	1
👨‍🏭	man factory worker	assembly|industrial	1	1
👩‍🏭	woman factory worker	assembly|industrial	1	1
🧑‍💼	office worker	architect|business|manager|white-collar	2	1
👨‍💼	man office worker	architect|business|manager|white-collar	1	1
👩‍💼	woman office worker	architect|business|manager|white-collar	1	1
🧑‍🔬	scientist	biologist|chemist|engineer|mathematician|physicist	2	1
👨‍🔬	man scientist	biologist|chemist|engineer|mathematician|physicist	1	1
👩‍🔬	woman scientist	biologist|chemist|engineer|mathematician|physicist	1	1
🧑‍💻	technologist	coder|computer|developer|inventor|software	2	1
👨‍💻	man technologist	coder|computer|developer|inventor|software	1	1
👩‍💻	woman technologist	coder|computer|developer|inventor|software	1	1
🧑‍🎤	singer	actor|entertainer|rock|rockstar|star	2	1
👨‍🎤	man singer	actor|entertainer|rock|rockstar|star	1	1
👩‍🎤	woman singer	actor|entertainer|rock|rockstar|star	1	1
🧑‍🎨	artist	palette	2	1
👨‍🎨	man artist	palette	1	1
👩‍🎨	woman artist	palette	1	1
🧑‍✈️	pilot	plane	2	1
👨‍✈️	man pilot	plane	1	1
👩‍✈️	woman pilot	plane	1	1
🧑‍🚀	astronaut	rocket|space	2	1
👨‍🚀	man astronaut	rocket|space	1	1
👩‍🚀	woman astronaut	rocket|space	1	1
🧑‍🚒	firefighter	fire|firetruck	2	1
👨‍🚒	man firefighter	fire|firetruck	1	1
👩‍🚒	woman firefighter	fire|firetruck	1	1
👮	police officer	apprehend|arrest|citation|cop|law|over|pulled|undercover	0	1
👮‍♂️	man police officer	apprehend|arrest|citation|cop|law|over|pulled|undercover	1	1
👮‍♀️	woman police officer	apprehend|arrest|citation|cop|law|over|pulled|undercover	1	1
🕵️	detective	sleuth|spy	0	1
🕵️‍♂️	man detective	sleuth|spy	1	1
🕵️‍♀️	woman detective	sleuth|spy	1	1
💂	guard	buckingham|helmet|london|palace	0	1
💂‍♂️	man guard	buckingham|helmet|london|palace	1	1
💂‍♀️	woman guard	buckingham|helmet|london|palace	1	1
🥷	ninja	assassin|fight|fighter|hidden|person|secret|skills|sly|soldier|stealth|war	3	1
👷	construction worker	build|fix|hardhat|hat|man|person|rebuild|remodel|repair|work	0	1
👷‍♂️	man construction worker	build|fix|hardhat|hat|rebuild|remodel|repair|work	1	1
👷‍♀️	woman construction worker	build|fix|hardhat|hat|man|rebuild|remodel|repair|work	1	1
🫅	person with crown	monarch|noble|regal|royal|royalty	3	1
🤴	prince	crown|fairy|fairytale|fantasy|king|royal|royalty|tale	1	1
👸	princess	crown|fairy|fairytale|fantasy|queen|royal|royalty|tale	0	1
👳	person wearing turban		0	1
👳‍♂️	man wearing turban		1	1
👳‍♀️	woman wearing turban		1	1
👲	person with skullcap	Chinese|cap|gua|guapi|hat|mao|pi	0	1
🧕	woman with headscarf	bandana|head|hijab|kerchief|mantilla|tichel	1	1
🤵	person in tuxedo	formal|wedding	1	1
🤵‍♂️	man in tuxedo	formal|groom|wedding	3	1
🤵‍♀️	woman in tuxedo	formal|wedding	3	1
👰	person with veil	wedding	0	1
👰‍♂️	man with veil	wedding	3	1
👰‍♀️	woman with veil	bride|wedding	3	1
🤰	pregnant woman		1	1
🫃	pregnant man	belly|bloated|full|overeat	3	1
🫄	pregnant person	belly|bloated|full|overeat|stuffed	3	1
🤱	breast-feeding	baby|breast|feeding|mom|mother|nursing|woman	1	1
👩‍🍼	woman feeding baby	feed|mom|mother|nanny|newborn|nursing	3	1
👨‍🍼	man feeding baby	dad|father|feed|nanny|newborn|nursing	3	1
🧑‍🍼	person feeding baby	feed|nanny|newborn|nursing|parent	3	1
👼	baby angel	church|face|fairy|fairytale|fantasy|tale	0	1
🎅	Santa Claus	Christmas|celebration|fairy|fantasy|father|holiday|merry|tale|xmas	0	1
🤶	Mrs. Claus	Christmas|Mrs|celebration|fairy|fantasy|holiday|merry|mother|santa|tale|xmas	1	1
🧑‍🎄	Mx Claus	Christmas|celebration|fairy|fantasy|holiday|merry|santa|tale|xmas	3	1
🦸	superhero	good|hero|superpower	2	1
🦸‍♂️	man superhero	good|hero|superpower	2	1
🦸‍♀️	woman superhero	good|hero|heroine|superpower	2	1
🦹	supervillain	bad|criminal|evil|superpower|villain	2	1
🦹‍♂️	man supervillain	bad|criminal|evil|superpower|villain	2	1
🦹‍♀️	woman supervillain	bad|criminal|evil|superpower|villain	2	1
🧙	mage	fantasy|magic|play|sorcerer|sorceress|sorcery|spell|summon|witch|wizard	1	1
🧙‍♂️	man mage	fantasy|magic|play|sorcerer|sorceress|sorcery|spell|summon|witch|wizard	1	1
🧙‍♀️	woman mage	fantasy|magic|play|sorcerer|sorceress|sorcery|spell|summon|witch|wizard	1	1
🧚	fairy	fairytale|fantasy|myth|person|pixie|tale|wings	1	1
🧚‍♂️	man fairy	Oberon|Puck|fairytale|fantasy|myth|person|pixie|tale|wings	1	1
🧚‍♀️	woman fairy	Titania|fairytale|fantasy|myth|person|pixie|tale|wings	1	1
🧛	vampire	Dracula|blood|fangs|halloween|scary|supernatural|teeth|undead	1	1
🧛‍♂️	man vampire	blood|fangs|halloween|scary|supernatural|teeth|undead	1	1
🧛‍♀️	woman vampire	blood|fangs|halloween|scary|supernatural|teeth|undead	1	1
🧜	merperson	creature|fairytale|folklore|ocean|sea|siren|trident	1	1
🧜‍♂️	merman	Neptune|Poseidon|Triton|creature|fairytale|folklore|ocean|sea|siren|trident	1	1
🧜‍♀️	mermaid	creature|fairytale|folklore|merwoman|ocean|sea|siren|trident	1	1
🧝	elf	elves|enchantment|fantasy|folklore|magic|magical|myth	1	1
🧝‍♂️	man elf	elves|enchantment|fantasy|folklore|magic|magical|myth	1	1
🧝‍♀️	woman elf	elves|enchantment|fantasy|folklore|magic|magical|myth	1	1
🧞	genie	djinn|fantasy|jinn|lamp|myth|rub|wishes	1
🧞‍♂️	man genie	djinn|fantasy|jinn|lamp|myth|rub|wishes	1
🧞‍♀️	woman genie	djinn|fantasy|jinn|lamp|myth|rub|wishes	1
🧟	zombie	apocalypse|dead|halloween|horror|scary|undead|walking	1
🧟‍♂️	man zombie	apocalypse|dead|halloween|horror|scary|undead|walking	1
🧟‍♀️	woman zombie	apocalypse|dead|halloween|horror|scary|undead|walking	1
🧌	troll	fairy|fantasy|monster|tale|trolling	3
🫈	hairy creature	bigfoot|cryptid|forest|giant|sasquatch|woodwose|yeti	4
💆	person getting massage	face|headache|relax|relaxing|salon|soothe|spa|tension|therapy|treatment	0	1
💆‍♂️	man getting massage	face|headache|relax|relaxing|salon|soothe|spa|tension|therapy|treatment	1	1
💆‍♀️	woman getting massage	face|headache|relax|relaxing|salon|soothe|spa|tension|therapy|treatment	1	1
💇	person getting haircut	barber|beauty|chop|cosmetology|cut|groom|hair|parlor|shears|style	0	1
💇‍♂️	man getting haircut	barber|beauty|chop|cosmetology|cut|groom|hair|parlor|person|shears|style	1	1
💇‍♀️	woman getting haircut	barber|beauty|chop|cosmetology|cut|groom|hair|parlor|person|shears|style	1	1
🚶	person walking	amble|gait|hike|man|pace|pedestrian|stride|stroll|walk	0	1
🚶‍♂️	man walking	amble|gait|hike|pace|pedestrian|stride|stroll|walk	1	1
🚶‍♀️	woman walking	amble|gait|hike|man|pace|pedestrian|stride|stroll|walk	1	1
🚶‍➡️	person walking: facing right	amble|gait|hike|man|pace|pedestrian|stride|stroll|walk|walking	3	1
🚶‍♀️‍➡️	woman walking: facing right	amble|gait|hike|man|pace|pedestrian|stride|stroll|walk|walking	3	1
🚶‍♂️‍➡️	man walking: facing right	amble|gait|hike|pace|pedestrian|stride|stroll|walk|walking	3	1
🧍	person standing	stand	2	1
🧍‍♂️	man standing	stand	2	1
🧍‍♀️	woman standing	stand	2	1
🧎	person kneeling	kneel|knees	2	1
🧎‍♂️	man kneeling	kneel|knees	2	1
🧎‍♀️	woman kneeling	kneel|knees	2	1
🧎‍➡️	person kneeling: facing right	kneel|kneeling|knees	3	1
🧎‍♀️‍➡️	woman kneeling: facing right	kneel|kneeling|knees	3	1
🧎‍♂️‍➡️	man kneeling: facing right	kneel|kneeling|knees	3	1
🧑‍🦯	person with white cane	accessibility|blind|probing	2	1
🧑‍🦯‍➡️	person with white cane: facing right	accessibility|blind|cane|probing	3	1
👨‍🦯	man with white cane	accessibility|blind|probing	2	1
👨‍🦯‍➡️	man with white cane: facing right	accessibility|blind|cane|probing	3	1
👩‍🦯	woman with white cane	accessibility|blind|probing	2	1
👩‍🦯‍➡️	woman with white cane: facing right	accessibility|blind|cane|probing	3	1
🧑‍🦼	person in motorized wheelchair	accessibility	2	1
🧑‍🦼‍➡️	person in motorized wheelchair: facing right	accessibility|wheelchair	3	1
👨‍🦼	man in motorized wheelchair	accessibility	2	1
👨‍🦼‍➡️	man in motorized wheelchair: facing right	accessibility|wheelchair	3	1
👩‍🦼	woman in motorized wheelchair	accessibility	2	1
👩‍🦼‍➡️	woman in motorized wheelchair: facing right	accessibility|wheelchair	3	1
🧑‍🦽	person in manual wheelchair	accessibility	2	1
🧑‍🦽‍➡️	person in manual wheelchair: facing right	accessibility|wheelchair	3	1
👨‍🦽	man in manual wheelchair	accessibility	2	1
👨‍🦽‍➡️	man in manual wheelchair: facing right	accessibility|wheelchair	3	1
👩‍🦽	woman in manual wheelchair	accessibility	2	1
👩‍🦽‍➡️	woman in manual wheelchair: facing right	accessibility|wheelchair	3	1
🏃	person running	fast|hurry|marathon|move|quick|race|racing|run|rush|speed	0	1
🏃‍♂️	man running	fast|hurry|marathon|move|quick|race|racing|run|rush|speed	1	1
🏃‍♀️	woman running	fast|hurry|marathon|move|quick|race|racing|run|rush|speed	1	1
🏃‍➡️	person running: facing right	fast|hurry|marathon|move|quick|race|racing|run|rush|speed	3	1
🏃‍♀️‍➡️	woman running: facing right	fast|hurry|marathon|move|quick|race|racing|run|rush|speed	3	1
🏃‍♂️‍➡️	man running: facing right	fast|hurry|marathon|move|quick|race|racing|run|rush|speed	3	1
🧑‍🩰	ballet dancer		4	1
💃	woman dancing	dance|dancer|elegant|festive|flair|flamenco|groove|let’s|salsa|tango	0	1
🕺	man dancing	dance|dancer|elegant|festive|flair|flamenco|groove|let’s|salsa|tango	1	1
🕴️	person in suit levitating	business	0	1
👯	people with bunny ears	bestie|bff|counterpart|dancer|double|ear|identical|pair|party|partying|soulmate|twin|twinsies	0	1
👯‍♂️	men with bunny ears	bestie|bff|counterpart|dancer|double|ear|identical|pair|party|partying|people|soulmate|twin|twinsies	1	1
👯‍♀️	women with bunny ears	bestie|bff|counterpart|dancer|double|ear|identical|pair|party|partying|people|soulmate|twin|twinsies	1	1
🧖	person in steamy room	day|luxurious|pamper|relax|sauna|spa|steam|steambath|unwind	1	1
🧖‍♂️	man in steamy room	day|luxurious|pamper|relax|sauna|spa|steam|steambath|unwind	1	1
🧖‍♀️	woman in steamy room	day|luxurious|pamper|relax|sauna|spa|steam|steambath|unwind	1	1
🧗	person climbing	climb|climber|mountain|rock|scale|up	1	1
🧗‍♂️	man climbing	climb|climber|mountain|rock|scale|up	1	1
🧗‍♀️	woman climbing	climb|climber|mountain|rock|scale|up	1	1
🤺	person fencing	fencer|sword	1
🏇	horse racing	jockey|racehorse|riding|sport	0	1
⛷️	skier	ski|snow	0
🏂	snowboarder	ski|snow|snowboard|sport	0	1
🏌️	person golfing	ball|birdie|caddy|driving|golf|green|pga|putt|range|tee	0	1
🏌️‍♂️	man golfing	ball|birdie|caddy|driving|golf|green|pga|putt|range|tee	1	1
🏌️‍♀️	woman golfing	ball|birdie|caddy|driving|golf|green|pga|putt|range|tee	1	1
🏄	person surfing	beach|ocean|sport|surf|surfer|swell|waves	0	1
🏄‍♂️	man surfing	beach|ocean|sport|surf|surfer|swell|waves	1	1
🏄‍♀️	woman surfing	beach|ocean|person|sport|surf|surfer|swell|waves	1	1
🚣	person rowing boat	canoe|cruise|fishing|lake|oar|paddle|raft|river|row|rowboat	0	1
🚣‍♂️	man rowing boat	canoe|cruise|fishing|lake|oar|paddle|raft|river|row|rowboat	1	1
🚣‍♀️	woman rowing boat	canoe|cruise|fishing|lake|oar|paddle|raft|river|row|rowboat	1	1
🏊	person swimming	freestyle|sport|swim|swimmer|triathlon	0	1
🏊‍♂️	man swimming	freestyle|sport|swim|swimmer|triathlon	1	1
🏊‍♀️	woman swimming	freestyle|man|sport|swim|swimmer|triathlon	1	1
⛹️	person bouncing ball	athletic|basketball|championship|dribble|net|player|throw	0	1
⛹️‍♂️	man bouncing ball	athletic|basketball|championship|dribble|net|player|throw	1	1
⛹️‍♀️	woman bouncing ball	athletic|basketball|championship|dribble|net|player|throw	1	1
🏋️	person lifting weights	barbell|bodybuilder|deadlift|lifter|powerlifting|weight|weightlifter|workout	0	1
🏋️‍♂️	man lifting weights	barbell|bodybuilder|deadlift|lifter|powerlifting|weight|weightlifter|workout	1	1
🏋️‍♀️	woman lifting weights	barbell|bodybuilder|deadlift|lifter|powerlifting|weight|weightlifter|workout	1	1
🚴	person biking	bicycle|bicyclist|bike|cycle|cyclist|riding|sport	0	1
🚴‍♂️	man biking	bicycle|bicyclist|bike|cycle|cyclist|riding|sport	1	1
🚴‍♀️	woman biking	bicycle|bicyclist|bike|cycle|cyclist|riding|sport	1	1
🚵	person mountain biking	bicycle|bicyclist|bike|cycle|cyclist|riding|sport	0	1
🚵‍♂️	man mountain biking	bicycle|bicyclist|bike|cycle|cyclist|riding|sport	1	1
🚵‍♀️	woman mountain biking	bicycle|bicyclist|bike|cycle|cyclist|riding|sport	1	1
🤸	person cartwheeling	active|cartwheel|excited|flip|gymnastics|happy|somersault	1	1
🤸‍♂️	man cartwheeling	active|cartwheel|excited|flip|gymnastics|happy|somersault	1	1
🤸‍♀️	woman cartwheeling	active|cartwheel|excited|flip|gymnastics|happy|somersault	1	1
🤼	people wrestling	combat|duel|grapple|ring|tournament|wrestle	1	1
🤼‍♂️	men wrestling	combat|duel|grapple|ring|tournament|wrestle	1	1
🤼‍♀️	women wrestling	combat|duel|grapple|ring|tournament|wrestle	1	1
🤽	person playing water polo	sport|swimming|waterpolo	1	1
🤽‍♂️	man playing water polo	sport|swimming|waterpolo	1	1
🤽‍♀️	woman playing water polo	sport|swimming|waterpolo	1	1
🤾	person playing handball	athletics|ball|catch|chuck|hurl|lob|pitch|sport|throw|toss	1	1
🤾‍♂️	man playing handball	athletics|ball|catch|chuck|hurl|lob|pitch|sport|throw|toss	1	1
🤾‍♀️	woman playing handball	athletics|ball|catch|chuck|hurl|lob|pitch|sport|throw|toss	1	1
🤹	person juggling	act|balance|balancing|handle|juggle|manage|multitask|skill	1	1
🤹‍♂️	man juggling	act|balance|balancing|handle|juggle|manage|multitask|skill	1	1
🤹‍♀️	woman juggling	act|balance|balancing|handle|juggle|manage|multitask|skill	1	1
🧘	person in lotus position	cross|legged|legs|meditation|peace|relax|serenity|yoga|yogi|zen	1	1
🧘‍♂️	man in lotus position	cross|legged|legs|meditation|peace|relax|serenity|yoga|yogi|zen	1	1
🧘‍♀️	woman in lotus position	cross|legged|legs|meditation|peace|relax|serenity|yoga|yogi|zen	1	1
🛀	person taking bath	bathtub|tub	0	1
🛌	person in bed	bedtime|good|goodnight|hotel|nap|night|sleep|tired|zzz	0	1
🧑‍🤝‍🧑	people holding hands	bae|bestie|bff|couple|dating|flirt|friends|hand|hold|twins	2	1,5
👭	women holding hands	bae|bestie|bff|couple|dating|flirt|friends|girls|hand|hold|sisters|twins	0	1
👫	woman and man holding hands	bae|bestie|bff|couple|dating|flirt|friends|hand|hold|twins	0	1
👬	men holding hands	bae|bestie|bff|boys|brothers|couple|dating|flirt|friends|hand|hold|twins	0	1
💏	kiss	anniversary|babe|bae|couple|date|dating|heart|love|mwah|person|romance|together|xoxo	0	1
👩‍❤️‍💋‍👨	kiss: woman, man	anniversary|babe|bae|couple|date|dating|heart|kiss|love|mwah|person|romance|together|woman|xoxo	1	1,8
👨‍❤️‍💋‍👨	kiss: man, man	anniversary|babe|bae|couple|date|dating|heart|kiss|love|mwah|person|romance|together|xoxo	1	1,8
👩‍❤️‍💋‍👩	kiss: woman, woman	anniversary|babe|bae|couple|date|dating|heart|kiss|love|mwah|person|romance|together|xoxo	1	1,8
💑	couple with heart	anniversary|babe|bae|dating|kiss|love|person|relationship|romance|together|you	0	1
👩‍❤️‍👨	couple with heart: woman, man	anniversary|babe|bae|dating|heart|kiss|love|person|relationship|romance|together|woman|you	1	1,6
👨‍❤️‍👨	couple with heart: man, man	anniversary|babe|bae|dating|heart|kiss|love|person|relationship|romance|together|you	1	1,6
👩‍❤️‍👩	couple with heart: woman, woman	anniversary|babe|bae|dating|heart|kiss|love|person|relationship|romance|together|you	1	1,6
👨‍👩‍👦	family: man, woman, boy	child|family|man|woman	1
👨‍👩‍👧	family: man, woman, girl	child|family|man|woman	1
👨‍👩‍👧‍👦	family: man, woman, girl, boy	child|family|girl|man|woman	1
👨‍👩‍👦‍👦	family: man, woman, boy, boy	child|family|man|woman	1
👨‍👩‍👧‍👧	family: man, woman, girl, girl	child|family|man|woman	1
👨‍👨‍👦	family: man, man, boy	child|family|man	1
👨‍👨‍👧	family: man, man, girl	child|family|man	1
👨‍👨‍👧‍👦	family: man, man, girl, boy	child|family|girl|man	1
👨‍👨‍👦‍👦	family: man, man, boy, boy	child|family|man	1
👨‍👨‍👧‍👧	family: man, man, girl, girl	child|family|man	1
👩‍👩‍👦	family: woman, woman, boy	child|family|woman	1
👩‍👩‍👧	family: woman, woman, girl	child|family|woman	1
👩‍👩‍👧‍👦	family: woman, woman, girl, boy	child|family|girl|woman	1
👩‍👩‍👦‍👦	family: woman, woman, boy, boy	child|family|woman	1
👩‍👩‍👧‍👧	family: woman, woman, girl, girl	child|family|woman	1
👨‍👦	family: man, boy	child|family|man	1
👨‍👦‍👦	family: man, boy, boy	child|family|man	1
👨‍👧	family: man, girl	child|family|man	1
👨‍👧‍👦	family: man, girl, boy	child|family|girl|man	1
👨‍👧‍👧	family: man, girl, girl	child|family|man	1
👩‍👦	family: woman, boy	child|family|woman	1
👩‍👦‍👦	family: woman, boy, boy	child|family|woman	1
👩‍👧	family: woman, girl	child|family|woman	1
👩‍👧‍👦	family: woman, girl, boy	child|family|girl|woman	1
👩‍👧‍👧	family: woman, girl, girl	child|family|woman	1
🗣️	speaking head	face|silhouette|speak	0
👤	bust in silhouette	mysterious|shadow	0
👥	busts in silhouette	bff|bust|everyone|friend|friends|people	0
🫂	people hugging	comfort|embrace|farewell|friendship|goodbye|hello|hug|love|thanks	3
👪	family	child	0
🧑‍🧑‍🧒	family: adult, adult, child	adult|family	3
🧑‍🧑‍🧒‍🧒	family: adult, adult, child, child	adult|family	3
🧑‍🧒	family: adult, child	adult|family	3
🧑‍🧒‍🧒	family: adult, child, child	adult|family	3
👣	footprints	barefoot|clothing|footprint|omw|print|walk	0
🫆	fingerprint	clue|crime|detective|forensics|identity|mystery|print|safety|trace	4
nature
🐵	monkey face	animal|banana	0
🐒	monkey	animal|banana	0
🦍	gorilla	animal	1
🦧	orangutan	animal|ape|monkey	2
🐶	dog face	adorbs|animal|pet|puppies|puppy	0
🐕	dog	animal|animals|dogs|pet	0
🦮	guide dog	accessibility|animal|blind	2
🐕‍🦺	service dog	accessibility|animal|assistance	2
🐩	poodle	animal|dog|fluffy	0
🐺	wolf	animal|face	0
🦊	fox	animal|face	1
🦝	raccoon	animal|curious|sly	2
🐱	cat face	animal|kitten|kitty|pet	0
🐈	cat	animal|animals|cats|kitten|pet	0
🐈‍⬛	black cat	animal|feline|halloween|meow|unlucky	3
🦁	lion	Leo|alpha|animal|face|mane|order|rawr|roar|safari|strong|zodiac	0
🐯	tiger face	animal|big|cat|predator	0
🐅	tiger	animal|big|cat|predator|zoo	0
🐆	leopard	animal|big|cat|predator|zoo	0
🐴	horse face	animal|dressage|equine|farm|horses	0
🫎	moose	alces|animal|antlers|elk|mammal	3
🫏	donkey	animal|ass|burro|hinny|mammal|mule|stubborn	3
🐎	horse	animal|equestrian|farm|racehorse|racing	0
🦄	unicorn	face	0
🦓	zebra	animal|stripe	1
🦌	deer	animal	1
🦬	bison	animal|buffalo|herd|wisent	3
🐮	cow face	animal|farm|milk|moo	0
🐂	ox	Taurus|animal|animals|bull|farm|zodiac	0
🐃	water buffalo	animal|zoo	0
🐄	cow	animal|animals|farm|milk|moo	0
🐷	pig face	animal|bacon|farm|pork	0
🐖	pig	animal|bacon|farm|pork|sow	0
🐗	boar	animal|pig	0
🐽	pig nose	animal|face|farm|smell|snout	0
🐏	ram	Aries|animal|horns|male|sheep|zodiac|zoo	0
🐑	ewe	animal|baa|farm|female|fluffy|lamb|sheep|wool	0
🐐	goat	Capricorn|animal|farm|milk|zodiac	0
🐪	camel	animal|desert|dromedary|hump|one	0
🐫	two-hump camel	animal|bactrian|desert|hump|two	0
🦙	llama	alpaca|animal|guanaco|vicuña|wool	2
🦒	giraffe	animal|spots	1
🐘	elephant	animal	0
🦣	mammoth	animal|extinction|large|tusk|wooly	3
🦏	rhinoceros	animal	1
🦛	hippopotamus	animal|hippo	2
🐭	mouse face	animal	0
🐁	mouse	animal|animals	0
🐀	rat	animal	0
🐹	hamster	animal|face|pet	0
🐰	rabbit face	animal|bunny|pet	0
🐇	rabbit	animal|bunny|pet	0
🐿️	chipmunk	animal|squirrel	0
🦫	beaver	animal|dam|teeth	3
🦔	hedgehog	animal|spiny	1
🦇	bat	animal|vampire	1
🐻	bear	animal|face|grizzly|growl|honey	0
🐻‍❄️	polar bear	animal|arctic|white	3
🐨	koala	animal|australia|bear|down|face|marsupial|under	0
🐼	panda	animal|bamboo|face	0
🦥	sloth	lazy|slow	2
🦦	otter	animal|fishing|playful	2
🦨	skunk	animal|stink	2
🦘	kangaroo	animal|joey|jump|marsupial	2
🦡	badger	animal|honey|pester	2
🐾	paw prints	feet|paws|print	0
🦃	turkey	bird|gobble|thanksgiving	0
🐔	chicken	animal|bird|ornithology	0
🐓	rooster	animal|bird|ornithology	0
🐣	hatching chick	animal|baby|bird|egg	0
🐤	baby chick	animal|bird|ornithology	0
🐥	front-facing baby chick	animal|bird|newborn|ornithology	0
🐦	bird	animal|ornithology	0
🐧	penguin	animal|antarctica|bird|ornithology	0
🕊️	dove	bird|fly|ornithology|peace	0
🦅	eagle	animal|bird|ornithology	1
🦆	duck	animal|bird|ornithology	1
🦢	swan	animal|bird|cygnet|duckling|ornithology|ugly	2
🦉	owl	animal|bird|ornithology|wise	1
🦤	dodo	animal|bird|extinction|large|ornithology	3
🪶	feather	bird|flight|light|plumage	3
🦩	flamingo	animal|bird|flamboyant|ornithology|tropical	2
🦚	peacock	animal|bird|colorful|ornithology|ostentatious|peahen|pretty|proud	2
🦜	parrot	animal|bird|ornithology|pirate|talk	2
🪽	wing	angelic|ascend|aviation|bird|fly|flying|heavenly|mythology|soar	3
🐦‍⬛	black bird	animal|beak|caw|corvid|crow|ornithology|raven|rook	3
🪿	goose	animal|bird|duck|flock|fowl|gaggle|gander|geese|honk|ornithology|silly	3
🐦‍🔥	phoenix	ascend|ascension|emerge|fantasy|firebird|glory|immortal|rebirth|reincarnation|reinvent|renewal|revival|revive|rise|transform	3
🐸	frog	animal|face	0
🐊	crocodile	animal|zoo	0
🐢	turtle	animal|terrapin|tortoise	0
🦎	lizard	animal|reptile	1
🐍	snake	Ophiuchus|animal|bearer|serpent|zodiac	0
🐲	dragon face	animal|fairy|fairytale|tale	0
🐉	dragon	animal|fairy|fairytale|knights|tale	0
🦕	sauropod	brachiosaurus|brontosaurus|dinosaur|diplodocus	1
🦖	T-Rex	Rex|T|Tyrannosaurus|dinosaur	1
🐳	spouting whale	animal|beach|face|ocean	0
🐋	whale	animal|beach|ocean	0
🐬	dolphin	animal|beach|flipper|ocean	0
🫍	orca	marine|ocean|whale	4
🦭	seal	animal|lion|ocean|sea	3
🐟	fish	Pisces|animal|dinner|fishes|fishing|zodiac	0
🐠	tropical fish	animal|fishes	0
🐡	blowfish	animal|fish	0
🦈	shark	animal|fish	1
🐙	octopus	animal|creature|ocean	0
🐚	spiral shell	animal|beach|conch|sea	0
🪸	coral	change|climate|ocean|reef|sea	3
🪼	jellyfish	animal|aquarium|burn|invertebrate|jelly|life|marine|ocean|ouch|plankton|sea|sting|stinger|tentacles	3
🦀	crab	Cancer|zodiac	0
🦞	lobster	animal|bisque|claws|seafood	2
🦐	shrimp	food|shellfish|small	1
🦑	squid	animal|food|mollusk	1
🦪	oyster	diving|pearl	2
🐌	snail	animal|escargot|garden|nature|slug	0
🦋	butterfly	insect|pretty	1
🐛	bug	animal|garden|insect	0
🐜	ant	animal|garden|insect	0
🐝	honeybee	animal|bee|bumblebee|honey|insect|nature|spring	0
🪲	beetle	animal|bug|insect	3
🐞	lady beetle	animal|garden|insect|ladybird|ladybug|nature	0
🦗	cricket	Orthoptera|animal|bug|grasshopper|insect	1
🪳	cockroach	animal|insect|pest|roach	3
🕷️	spider	animal|insect	0
🕸️	spider web		0
🦂	scorpion	Scorpio|Scorpius|zodiac	0
🦟	mosquito	bite|disease|fever|insect|malaria|pest|virus	2
🪰	fly	animal|disease|insect|maggot|pest|rotting	3
🪱	worm	animal|annelid|earthworm|parasite	3
🦠	microbe	amoeba|bacteria|science|virus	2
💐	bouquet	anniversary|birthday|date|flower|love|plant|romance	0
🌸	cherry blossom	flower|plant|spring|springtime	0
💮	white flower		0
🪷	lotus	Buddhism|Hinduism|beauty|calm|flower|peace|purity|serenity	3
🏵️	rosette	plant	0
🌹	rose	beauty|elegant|flower|love|plant|red|valentine	0
🥀	wilted flower	dying	1
🌺	hibiscus	flower|plant	0
🌻	sunflower	flower|outdoors|plant|sun	0
🌼	blossom	buttercup|dandelion|flower|plant	0
🌷	tulip	blossom|flower|growth|plant	0
🪻	hyacinth	bloom|bluebonnet|flower|indigo|lavender|lilac|lupine|plant|purple|shrub|snapdragon|spring|violet	3
🌱	seedling	plant|sapling|sprout|young	0
🪴	potted plant	decor|grow|house|nurturing|pot	3
🌲	evergreen tree	christmas|forest|pine	0
🌳	deciduous tree	forest|green|habitat|shedding	0
🌴	palm tree	beach|plant|tropical	0
🌵	cactus	desert|drought|nature|plant	0
🌾	sheaf of rice	ear|grain|grains|plant	0
🌿	herb	leaf|plant	0
☘️	shamrock	irish|plant	0
🍀	four leaf clover	4|four-leaf|irish|lucky|plant	0
🍁	maple leaf	falling	0
🍂	fallen leaf	autumn|fall|falling	0
🍃	leaf fluttering in wind	blow|flutter	0
🪹	empty nest	branch|home|nesting	3
🪺	nest with eggs	bird|branch|egg|nesting	3
🍄	mushroom	fungus|toadstool	0
🪾	leafless tree	bare|barren|branches|dead|drought|trunk|winter|wood	4
food
🍇	grapes	Dionysus|fruit|grape	0
🍈	melon	cantaloupe|fruit	0
🍉	watermelon	fruit	0
🍊	tangerine	c|citrus|fruit|nectarine|orange|vitamin	0
🍋	lemon	citrus|fruit|sour	0
🍋‍🟩	lime	acidity|citrus|cocktail|fruit|garnish|key|margarita|mojito|refreshing|salsa|sour|tangy|tequila|tropical|zest	3
🍌	banana	fruit|potassium	0
🍍	pineapple	colada|fruit|pina|tropical	0
🥭	mango	food|fruit|tropical	2
🍎	red apple	diet|food|fruit|health|ripe	0
🍏	green apple	fruit	0
🍐	pear	fruit	0
🍑	peach	fruit	0
🍒	cherries	berries|cherry|fruit|red	0
🍓	strawberry	berry|fruit	0
🫐	blueberries	berries|berry|bilberry|blue|blueberry|food|fruit	3
🥝	kiwi fruit	food	1
🍅	tomato	food|fruit|vegetable	0
🫒	olive	food	3
🥥	coconut	colada|palm|piña	1
🥑	avocado	food|fruit	1
🍆	eggplant	aubergine|vegetable	0
🥔	potato	food|vegetable	1
🥕	carrot	food|vegetable	1
🌽	ear of corn	crops|farm|maize|maze	0
🌶️	hot pepper		0
🫑	bell pepper	capsicum|food|vegetable	3
🥒	cucumber	food|pickle|vegetable	1
🥬	leafy green	bok|burgers|cabbage|choy|kale|lettuce|salad	2
🥦	broccoli	cabbage|wild	1
🧄	garlic	flavoring	2
🧅	onion	flavoring	2
🥜	peanuts	food|nut|peanut|vegetable	1
🫘	beans	food|kidney|legume|small	3
🌰	chestnut	almond|plant	0
🫚	ginger root	beer|health|herb|natural|spice	3
🫛	pea pod	beans|beanstalk|edamame|legume|soybean|vegetable|veggie	3
🍄‍🟫	brown mushroom	food|fungi|fungus|nature|pizza|portobello|shiitake|shroom|spore|sprout|toppings|truffle|vegetable|vegetarian|veggie	3
🫜	root vegetable	beet|food|garden|radish|salad|turnip|vegetarian	4
🍞	bread	carbs|food|grain|loaf|restaurant|toast|wheat	0
🥐	croissant	bread|breakfast|crescent|food|french|roll	1
🥖	baguette bread	food|french	1
🫓	flatbread	arepa|bread|food|gordita|lavash|naan|pita	3
🥨	pretzel	convoluted|twisted	1
🥯	bagel	bakery|bread|breakfast|schmear	2
🥞	pancakes	breakfast|crêpe|food|hotcake|pancake	1
🧇	waffle	breakfast|indecisive|iron	2
🧀	cheese wedge		0
🍖	meat on bone		0
🍗	poultry leg	bone|chicken|drumstick|hungry|turkey	0
🥩	cut of meat	chop|lambchop|porkchop|red|steak	1
🥓	bacon	breakfast|food|meat	1
🍔	hamburger	burger|eat|fast|food|hungry	0
🍟	french fries	fast|food	0
🍕	pizza	cheese|food|hungry|pepperoni|slice	0
🌭	hot dog	frankfurter|hotdog|sausage	0
🥪	sandwich	bread	1
🌮	taco	mexican	0
🌯	burrito	mexican|wrap	0
🫔	tamale	food|mexican|pamonha|wrapped	3
🥙	stuffed flatbread	falafel|food|gyro|kebab	1
🧆	falafel	chickpea|meatball	2
🥚	egg	breakfast|food	1
🍳	cooking	breakfast|easy|egg|fry|frying|over|pan|restaurant|side|sunny|up	0
🥘	shallow pan of food	casserole|paella	1
🍲	pot of food	soup|stew	0
🫕	fondue	cheese|chocolate|food|melted|pot|ski	3
🥣	bowl with spoon	breakfast|cereal|congee|oatmeal|porridge	1
🥗	green salad	food	1
🍿	popcorn	corn|movie|pop	0
🧈	butter	dairy	2
🧂	salt	condiment|flavor|mad|salty|shaker|taste|upset	2
🥫	canned food	can	1
🍱	bento box	food	0
🍘	rice cracker	food	0
🍙	rice ball	Japanese|food	0
🍚	cooked rice	food	0
🍛	curry rice	food	0
🍜	steaming bowl	chopsticks|food|noodle|pho|ramen|soup	0
🍝	spaghetti	food|meatballs|pasta|restaurant	0
🍠	roasted sweet potato	food	0
🍢	oden	food|kebab|restaurant|seafood|skewer|stick	0
🍣	sushi	food	0
🍤	fried shrimp	prawn|tempura	0
🍥	fish cake with swirl	food|pastry|restaurant	0
🥮	moon cake	autumn|festival|yuèbǐng	2
🍡	dango	Japanese|dessert|skewer|stick|sweet	0
🥟	dumpling	empanada|gyōza|jiaozi|pierogi|potsticker	1
🥠	fortune cookie	prophecy	1
🥡	takeout box	chopsticks|delivery|food|oyster|pail	1
🍦	soft ice cream	dessert|food|icecream|restaurant|serve|sweet	0
🍧	shaved ice	dessert|restaurant|sweet	0
🍨	ice cream	dessert|food|restaurant|sweet	0
🍩	doughnut	breakfast|dessert|donut|food|sweet	0
🍪	cookie	chip|chocolate|dessert|sweet	0
🎂	birthday cake	bday|celebration|dessert|happy|pastry|sweet	0
🍰	shortcake	cake|dessert|pastry|slice|sweet	0
🧁	cupcake	bakery|dessert|sprinkles|sugar|sweet|treat	2
🥧	pie	apple|filling|fruit|meat|pastry|pumpkin|slice	1
🍫	chocolate bar	candy|dessert|halloween|sweet|tooth	0
🍬	candy	cavities|dessert|halloween|restaurant|sweet|tooth|wrapper	0
🍭	lollipop	candy|dessert|food|restaurant|sweet	0
🍮	custard	dessert|pudding|sweet	0
🍯	honey pot	barrel|bear|food|honeypot|jar|sweet	0
🍼	baby bottle	babies|birth|born|drink|infant|milk|newborn	0
🥛	glass of milk	drink	1
☕	hot beverage	cafe|caffeine|chai|coffee|drink|morning|steaming|tea	0
🫖	teapot	brew|drink|food|pot|tea	3
🍵	teacup without handle	beverage|cup|drink|oolong|tea	0
🍶	sake	bar|beverage|bottle|cup|drink|restaurant	0
🍾	bottle with popping cork	bar|drink	0
🍷	wine glass	alcohol|bar|beverage|booze|club|drink|drinking|drinks|restaurant	0
🍸	cocktail glass	alcohol|bar|booze|club|drink|drinking|drinks|mad|martini|men	0
🍹	tropical drink	alcohol|bar|booze|club|cocktail|drinking|drinks|drunk|mai|party|tai|tropics	0
🍺	beer mug	alcohol|ale|bar|booze|drink|drinking|drinks|octoberfest|oktoberfest|pint|stein|summer	0
🍻	clinking beer mugs	alcohol|bar|booze|bottoms|cheers|clink|drinking|drinks	0
🥂	clinking glasses	celebrate|clink|drink|glass	1
🥃	tumbler glass	liquor|scotch|shot|whiskey|whisky	1
🫗	pouring liquid	accident|drink|empty|glass|oops|pour|spill|water	3
🥤	cup with straw	drink|juice|malt|soda|soft|water	1
🧋	bubble tea	boba|food|milk|pearl	3
🧃	beverage box	juice|straw|sweet	2
🧉	mate	drink	2
🧊	ice	cold|cube|iceberg	2
🥢	chopsticks	hashi|jeotgarak|kuaizi	1
🍽️	fork and knife with plate	cooking|dinner|eat	0
🍴	fork and knife	breakfast|breaky|cooking|cutlery|delicious|dinner|eat|feed|food|hungry|lunch|restaurant|yum|yummy	0
🥄	spoon	eat|tableware	1
🔪	kitchen knife	chef|cooking|hocho|tool|weapon	0
🫙	jar	condiment|container|empty|nothing|sauce|store	3
🏺	amphora	Aquarius|cooking|drink|jug|tool|weapon|zodiac	0
travel
🌍	globe showing Europe-Africa	Africa|Europe|earth|world	0
🌎	globe showing Americas	earth|world	0
🌏	globe showing Asia-Australia	Asia|Australia|earth|world	0
🌐	globe with meridians	earth|internet|web|world|worldwide	0
🗺️	world map		0
🗾	map of Japan		0
🧭	compass	direction|magnetic|navigation|orienteering	2
🏔️	snow-capped mountain	cold|snow	0
⛰️	mountain		0
🛘	landslide	avalanche|danger|disaster|earthquake|mountain|mudslide|rocks	4
🌋	volcano	eruption|mountain|nature	0
🗻	mount fuji	mountain|nature	0
🏕️	camping		0
🏖️	beach with umbrella		0
🏜️	desert		0
🏝️	desert island		0
🏞️	national park		0
🏟️	stadium		0
🏛️	classical building		0
🏗️	building construction	crane	0
🧱	brick	bricks|clay|mortar|wall	2
🪨	rock	boulder|heavy|solid|stone|tough	3
🪵	wood	log|lumber|timber	3
🛖	hut	home|house|roundhouse|shelter|yurt	3
🏘️	houses	house	0
🏚️	derelict house	home	0
🏠	house	building|country|heart|home|ranch|settle|simple|suburban|suburbia|where	0
🏡	house with garden	building|country|heart|home|ranch|settle|simple|suburban|suburbia|where	0
🏢	office building	city|cubical|job	0
🏣	Japanese post office	building	0
🏤	post office	European|building	0
🏥	hospital	building|doctor|medicine	0
🏦	bank	building	0
🏨	hotel	building	0
🏩	love hotel	building	0
🏪	convenience store	24|building|hours	0
🏫	school	building	0
🏬	department store	building	0
🏭	factory	building	0
🏯	Japanese castle	building	0
🏰	castle	European|building	0
💒	wedding	chapel|hitched|nuptials|romance	0
🗼	Tokyo tower		0
🗽	Statue of Liberty	new|ny|nyc|york	0
⛪	church	Christian|bless|chapel|cross|religion	0
🕌	mosque	Muslim|islam|masjid|religion	0
🛕	hindu temple		2
🕍	synagogue	Jew|Jewish|judaism|religion|temple	0
⛩️	shinto shrine	religion	0
🕋	kaaba	Muslim|hajj|islam|religion|umrah	0
⛲	fountain		0
⛺	tent	camping	0
🌁	foggy	fog	0
🌃	night with stars	star	0
🏙️	cityscape	city	0
🌄	sunrise over mountains	morning|sun	0
🌅	sunrise	morning|nature|sun	0
🌆	cityscape at dusk	building|city|evening|landscape|sun|sunset	0
🌇	sunset	building|dusk|sun	0
🌉	bridge at night		0
♨️	hot springs	hotsprings|steaming	0
🎠	carousel horse	entertainment	0
🛝	playground slide	amusement|park|play|playing|sliding|theme	3
🎡	ferris wheel	amusement|park|theme	0
🎢	roller coaster	amusement|park|theme	0
💈	barber pole	cut|fresh|haircut|shave	0
🎪	circus tent		0
🚂	locomotive	caboose|engine|railway|steam|train|trains|travel	0
🚃	railway car	electric|train|tram|travel|trolleybus	0
🚄	high-speed train	railway|shinkansen|speed	0
🚅	bullet train	high-speed|nose|railway|shinkansen|speed|travel	0
🚆	train	arrived|choo|railway	0
🚇	metro	subway|travel	0
🚈	light rail	arrived|monorail|railway	0
🚉	station	railway|train	0
🚊	tram	trolleybus	0
🚝	monorail	vehicle	0
🚞	mountain railway	car|trip	0
🚋	tram car	bus|trolley|trolleybus	0
🚌	bus	school|vehicle	0
🚍	oncoming bus	cars	0
🚎	trolleybus	bus|tram|trolley	0
🚐	minibus	bus|drive|van|vehicle	0
🚑	ambulance	emergency|vehicle	0
🚒	fire engine	truck	0
🚓	police car	5–0|cops|patrol	0
🚔	oncoming police car		0
🚕	taxi	cab|cabbie|car|drive|vehicle|yellow	0
🚖	oncoming taxi	cab|cabbie|cars|drove|hail|yellow	0
🚗	automobile	car|driving|vehicle	0
🚘	oncoming automobile	car|cars|drove|vehicle	0
🚙	sport utility vehicle	car|drive|recreational|sportutility	0
🛻	pickup truck	automobile|car|flatbed|pick-up|transportation	3
🚚	delivery truck	car|drive|vehicle	0
🚛	articulated lorry	car|drive|move|semi|truck|vehicle	0
🚜	tractor	vehicle	0
🏎️	racing car	zoom	0
🏍️	motorcycle	racing	0
🛵	motor scooter		1
🦽	manual wheelchair	accessibility	2
🦼	motorized wheelchair	accessibility	2
🛺	auto rickshaw	tuk	2
🚲	bicycle	bike|class|cycle|cycling|cyclist|gang|ride|spin|spinning	0
🛴	kick scooter		1
🛹	skateboard	board|skate|skater|wheels	2
🛼	roller skate	blades|skates|sport	3
🚏	bus stop	busstop	0
🛣️	motorway	highway|road	0
🛤️	railway track	train	0
🛢️	oil drum		0
⛽	fuel pump	diesel|fuelpump|gas|gasoline|station	0
🛞	wheel	car|circle|tire|turn|vehicle	3
🚨	police car light	alarm|alert|beacon|emergency|revolving|siren	0
🚥	horizontal traffic light	intersection|signal|stop|stoplight	0
🚦	vertical traffic light	drove|intersection|signal|stop|stoplight	0
🛑	stop sign	octagonal	1
🚧	construction	barrier	0
⚓	anchor	ship|tool	0
🛟	ring buoy	float|life|lifesaver|preserver|rescue|safety|save|saver|swim	3
⛵	sailboat	boat|resort|sailing|sea|yacht	0
🛶	canoe	boat	1
🚤	speedboat	billionaire|boat|lake|luxury|millionaire|summer|travel	0
🛳️	passenger ship		0
⛴️	ferry	boat|passenger	0
🛥️	motor boat	motorboat	0
🚢	ship	boat|passenger|travel	0
✈️	airplane	aeroplane|fly|flying|jet|plane|travel	0
🛩️	small airplane	aeroplane|plane	0
🛫	airplane departure	aeroplane|check-in|departures|plane	0
🛬	airplane arrival	aeroplane|arrivals|arriving|landing|plane	0
🪂	parachute	hang-glide|parasail|skydive	2
💺	seat	chair	0
🚁	helicopter	copter|roflcopter|travel|vehicle	0
🚟	suspension railway		0
🚠	mountain cableway	cable|gondola|lift|ski	0
🚡	aerial tramway	cable|car|gondola|ropeway	0
🛰️	satellite	space	0
🚀	rocket	launch|rockets|space|travel	0
🛸	flying saucer	UFO|aliens|extra|terrestrial	1
🛎️	bellhop bell	hotel	0
🧳	luggage	bag|packing|roller|suitcase|travel	2
⌛	hourglass done	sand|time|timer	0
⏳	hourglass not done	flowing|hours|sand|timer|waiting|yolo	0
⌚	watch	clock|time	0
⏰	alarm clock	hours|hrs|late|time|waiting	0
⏱️	stopwatch	clock|time	0
⏲️	timer clock		0
🕰️	mantelpiece clock	time	0
🕛	twelve o’clock	12|12:00|clock|time	0
🕧	twelve-thirty	12|12:30|30|clock|thirty|time|twelve	0
🕐	one o’clock	1|1:00|clock|time	0
🕜	one-thirty	1|1:30|30|clock|one|thirty|time	0
🕑	two o’clock	2|2:00|clock|time	0
🕝	two-thirty	2|2:30|30|clock|thirty|time|two	0
🕒	three o’clock	3|3:00|clock|time	0
🕞	three-thirty	3|30|3:30|clock|thirty|three|time	0
🕓	four o’clock	4|4:00|clock|time	0
🕟	four-thirty	30|4|4:30|clock|four|thirty|time	0
🕔	five o’clock	5|5:00|clock|time	0
🕠	five-thirty	30|5|5:30|clock|five|thirty|time	0
🕕	six o’clock	6|6:00|clock|time	0
🕡	six-thirty	30|6|6:30|clock|six|thirty	0
🕖	seven o’clock	0|7|7:00|clock	0
🕢	seven-thirty	30|7|7:30|clock|seven|thirty	0
🕗	eight o’clock	8|8:00|clock|time	0
🕣	eight-thirty	30|8|8:30|clock|eight|thirty|time	0
🕘	nine o’clock	9|9:00|clock|time	0
🕤	nine-thirty	30|9|9:30|clock|nine|thirty|time	0
🕙	ten o’clock	0|10|10:00|clock	0
🕥	ten-thirty	10|10:30|30|clock|ten|thirty|time	0
🕚	eleven o’clock	11|11:00|clock|time	0
🕦	eleven-thirty	11|11:30|30|clock|eleven|thirty|time	0
🌑	new moon	dark|space	0
🌒	waxing crescent moon	dreams|space	0
🌓	first quarter moon	space	0
🌔	waxing gibbous moon	space	0
🌕	full moon	space	0
🌖	waning gibbous moon	space	0
🌗	last quarter moon	space	0
🌘	waning crescent moon	space	0
🌙	crescent moon	ramadan|space	0
🌚	new moon face	space	0
🌛	first quarter moon face	space	0
🌜	last quarter moon face	dreams	0
🌡️	thermometer	weather	0
☀️	sun	bright|rays|space|sunny|weather	0
🌝	full moon face	bright	0
🌞	sun with face	beach|bright|day|heat|shine|sunny|sunshine|weather	0
🪐	ringed planet	saturn|saturnine	2
⭐	star	astronomy|medium|stars|white	0
🌟	glowing star	glittery|glow|night|shining|sparkle|win	0
🌠	shooting star	falling|night|space	0
🌌	milky way	space	0
☁️	cloud	weather	0
⛅	sun behind cloud	cloudy|weather	0
⛈️	cloud with lightning and rain	thunder|thunderstorm	0
🌤️	sun behind small cloud	weather	0
🌥️	sun behind large cloud	weather	0
🌦️	sun behind rain cloud	weather	0
🌧️	cloud with rain	weather	0
🌨️	cloud with snow	cold|weather	0
🌩️	cloud with lightning	weather	0
🌪️	tornado	cloud|weather|whirlwind	0
🌫️	fog	cloud|weather	0
🌬️	wind face	blow|cloud	0
🌀	cyclone	dizzy|hurricane|twister|typhoon|weather	0
🌈	rainbow	gay|genderqueer|glbt|glbtq|lesbian|lgbt|lgbtq|lgbtqia|nature|pride|queer|rain|trans|transgender|weather	0
🌂	closed umbrella	clothing|rain	0
☂️	umbrella	clothing|rain	0
☔	umbrella with rain drops	clothing|drop|weather	0
⛱️	umbrella on ground	rain|sun	0
⚡	high voltage	danger|electric|electricity|lightning|nature|thunder|thunderbolt|zap	0
❄️	snowflake	cold|snow|weather	0
☃️	snowman	cold|man|snow	0
⛄	snowman without snow	cold|man	0
☄️	comet	space	0
🔥	fire	af|burn|flame|hot|lit|litaf|tool	0
💧	droplet	cold|comic|drop|nature|sad|sweat|tear|water|weather	0
🌊	water wave	nature|ocean|surf|surfer|surfing	0
activities
🎃	jack-o-lantern	celebration|halloween|jack|lantern|pumpkin	0
🎄	Christmas tree	celebration	0
🎆	fireworks	boom|celebration|entertainment|yolo	0
🎇	sparkler	boom|celebration|fireworks|sparkle	0
🧨	firecracker	dynamite|explosive|fire|fireworks|light|pop|popping|spark	2
✨	sparkles	*|magic|sparkle|star	0
🎈	balloon	birthday|celebrate|celebration	0
🎉	party popper	awesome|birthday|celebrate|celebration|excited|hooray|tada|woohoo	0
🎊	confetti ball	celebrate|celebration|party|woohoo	0
🎋	tanabata tree	Japanese|banner|celebration	0
🎍	pine decoration	Japanese|bamboo|celebration|plant	0
🎎	Japanese dolls	celebration|doll|festival	0
🎏	carp streamer	celebration	0
🎐	wind chime	bell|celebration	0
🎑	moon viewing ceremony	celebration	0
🧧	red envelope	gift|good|hóngbāo|lai|luck|money|see	2
🎀	ribbon	celebration	0
🎁	wrapped gift	birthday|bow|box|celebration|christmas|present|surprise	0
🎗️	reminder ribbon	celebration	0
🎟️	admission tickets	ticket	0
🎫	ticket	admission|stub	0
🎖️	military medal	award|celebration	0
🏆	trophy	champion|champs|prize|slay|sport|victory|win|winning	0
🏅	sports medal	award|gold|winner	0
🥇	1st place medal	first|gold	1
🥈	2nd place medal	second|silver	1
🥉	3rd place medal	bronze|third	1
⚽	soccer ball	football|futbol|sport	0
⚾	baseball	ball|sport	0
🥎	softball	ball|glove|sports|underarm	2
🏀	basketball	ball|hoop|sport	0
🏐	volleyball	ball|game	0
🏈	american football	ball|bowl|sport|super	0
🏉	rugby football	ball|sport	0
🎾	tennis	ball|racquet|sport	0
🥏	flying disc	ultimate	2
🎳	bowling	ball|game|sport|strike	0
🏏	cricket game	ball|bat	0
🏑	field hockey	ball|game|stick	0
🏒	ice hockey	game|puck|stick	0
🥍	lacrosse	ball|goal|sports|stick	2
🏓	ping pong	ball|bat|game|paddle|pingpong|table|tennis	0
🏸	badminton	birdie|game|racquet|shuttlecock	0
🥊	boxing glove		1
🥋	martial arts uniform	judo|karate|taekwondo	1
🥅	goal net		1
⛳	flag in hole	golf|sport	0
⛸️	ice skate	skating	0
🎣	fishing pole	entertainment|fish|sport	0
🤿	diving mask	scuba|snorkeling	2
🎽	running shirt	athletics|sash	0
🎿	skis	ski|snow|sport	0
🛷	sled	luge|sledge|sleigh|snow|toboggan	1
🥌	curling stone	game|rock	1
🎯	bullseye	bull|dart|direct|entertainment|game|hit|target	0
🪀	yo-yo	fluctuate|toy	2
🪁	kite	fly|soar	2
🔫	water pistol	gun|handgun|revolver|tool|weapon	0
🎱	pool 8 ball	8ball|billiard|eight|game	0
🔮	crystal ball	fairy|fairytale|fantasy|fortune|future|magic|tale|tool	0
🪄	magic wand	magician|witch|wizard	3
🎮	video game	controller|entertainment	0
🕹️	joystick	game|video|videogame	0
🎰	slot machine	casino|gamble|gambling|game|slots	0
🎲	game die	dice|entertainment	0
🧩	puzzle piece	clue|interlocking|jigsaw	2
🧸	teddy bear	plaything|plush|stuffed|toy	2
🪅	piñata	candy|celebrate|celebration|cinco|de|festive|mayo|party|pinada|pinata	3
🪩	mirror ball	dance|disco|glitter|party	3
🪆	nesting dolls	babooshka|baboushka|babushka|doll|matryoshka|russia	3
♠️	spade suit	card|game	0
♥️	heart suit	card|emotion|game|hearts	0
♦️	diamond suit	card|game	0
♣️	club suit	card|clubs|game	0
♟️	chess pawn	dupe|expendable	2
🃏	joker	card|game|wildcard	0
🀄	mahjong red dragon	game	0
🎴	flower playing cards	Japanese|card|game	0
🎭	performing arts	actor|actress|art|entertainment|mask|theater|theatre|thespian	0
🖼️	framed picture	art|frame|museum|painting	0
🎨	artist palette	art|artsy|arty|colorful|creative|entertainment|museum|painter|painting	0
🧵	thread	needle|sewing|spool|string	2
🪡	sewing needle	embroidery|sew|stitches|sutures|tailoring|thread	3
🧶	yarn	ball|crochet|knit	2
🪢	knot	cord|rope|tangled|tie|twine|twist	3
objects
👓	glasses	clothing|eye|eyeglasses|eyewear	0
🕶️	sunglasses	dark|eye|eyewear|glasses	0
🥽	goggles	dive|eye|protection|scuba|swimming|welding	2
🥼	lab coat	clothes|doctor|dr|experiment|jacket|scientist|white	2
🦺	safety vest	emergency	2
👔	necktie	clothing|employed|serious|shirt|tie	0
👕	t-shirt	blue|casual|clothes|clothing|collar|dressed|shirt|shopping|tshirt|weekend	0
👖	jeans	blue|casual|clothes|clothing|denim|dressed|pants|shopping|trousers|weekend	0
🧣	scarf	bundle|cold|neck|up	1
🧤	gloves	hand	1
🧥	coat	brr|bundle|cold|jacket|up	1
🧦	socks	stocking	1
👗	dress	clothes|clothing|dressed|fancy|shopping	0
👘	kimono	clothing|comfortable	0
🥻	sari	clothing|dress	2
🩱	one-piece swimsuit	bathing|suit	2
🩲	briefs	bathing|one-piece|suit|swimsuit|underwear	2
🩳	shorts	bathing|pants|suit|swimsuit|underwear	2
👙	bikini	bathing|beach|clothing|pool|suit|swim	0
👚	woman’s clothes	blouse|clothing|collar|dress|dressed|lady|shirt|shopping|woman	0
🪭	folding hand fan	clack|clap|cool|cooling|dance|flirt|flutter|hot|shy	3
👛	purse	clothes|clothing|coin|dress|fancy|handbag|shopping	0
👜	handbag	bag|clothes|clothing|dress|lady|purse|shopping	0
👝	clutch bag	clothes|clothing|dress|handbag|pouch|purse	0
🛍️	shopping bags	bag|hotel	0
🎒	backpack	backpacking|bag|bookbag|education|rucksack|satchel|school	0
🩴	thong sandal	beach|flip|flop|sandals|shoe|thongs|zōri	3
👞	man’s shoe	brown|clothes|clothing|feet|foot|kick|man|shoes|shopping	0
👟	running shoe	athletic|clothes|clothing|fast|kick|shoes|shopping|sneaker|tennis	0
🥾	hiking boot	backpacking|brown|camping|outdoors|shoe	2
🥿	flat shoe	ballet|comfy|flats|slip-on|slipper	2
👠	high-heeled shoe	clothes|clothing|dress|fashion|heel|heels|shoes|shopping|stiletto|woman	0
👡	woman’s sandal	clothing|shoe|woman	0
🩰	ballet shoes	dance	2
👢	woman’s boot	clothes|clothing|dress|shoe|shoes|shopping|woman	0
🪮	hair pick	Afro|comb|groom	3
👑	crown	clothing|family|king|medieval|queen|royal|royalty|win	0
👒	woman’s hat	clothes|clothing|garden|hats|party|woman	0
🎩	top hat	clothes|clothing|fancy|formal|magic|tophat	0
🎓	graduation cap	celebration|clothing|education|hat|scholar	0
🧢	billed cap	baseball|bent|dad|hat	1
🪖	military helmet	army|soldier|war|warrior	3
⛑️	rescue worker’s helmet	aid|cross|face|hat	0
📿	prayer beads	clothing|necklace|religion	0
💄	lipstick	cosmetics|date|makeup	0
💍	ring	diamond|engaged|engagement|married|romance|shiny|sparkling|wedding	0
💎	gem stone	diamond|engagement|jewel|money|romance|wedding	0
🔇	muted speaker	mute|quiet|silent|sound	0
🔈	speaker low volume	soft|sound	0
🔉	speaker medium volume	sound	0
🔊	speaker high volume	loud|music|sound	0
📢	loudspeaker	address|communication|loud|public|sound	0
📣	megaphone	cheering|sound	0
📯	postal horn	post	0
🔔	bell	break|church|sound	0
🔕	bell with slash	forbidden|mute|no|not|prohibited|quiet|silent|sound	0
🎼	musical score	music|note	0
🎵	musical note	music|sound	0
🎶	musical notes	music|note|sound	0
🎙️	studio microphone	mic|music	0
🎚️	level slider	music	0
🎛️	control knobs	music	0
🎤	microphone	karaoke|mic|music|sing|sound	0
🎧	headphone	earbud|sound	0
📻	radio	entertainment|tbt|video	0
🎷	saxophone	instrument|music|sax	0
🎺	trumpet	instrument|music	0
🪊	trombone	brass|instrument|jazz|music|sad|slide	4
🪗	accordion	box|concertina|instrument|music|squeeze|squeezebox	3
🎸	guitar	instrument|music|strat	0
🎹	musical keyboard	instrument|music|piano	0
🎻	violin	instrument|music	0
🪕	banjo	music|stringed	2
🥁	drum	drumsticks|music	1
🪘	long drum	beat|conga|instrument|rhythm	3
🪇	maracas	cha|dance|instrument|music|party|percussion|rattle|shake|shaker	3
🪈	flute	band|fife|flautist|instrument|marching|music|orchestra|piccolo|pipe|recorder|woodwind	3
🪉	harp	cupid|instrument|love|music|orchestra	4
📱	mobile phone	cell|communication|telephone	0
📲	mobile phone with arrow	build|call|cell|communication|receive|telephone	0
☎️	telephone	phone	0
📞	telephone receiver	communication|phone|voip	0
📟	pager	communication	0
📠	fax machine	communication	0
🔋	battery		0
🪫	low battery	drained|electronic|energy|power	3
🔌	electric plug	electricity	0
💻	laptop	computer|office|pc|personal	0
🖥️	desktop computer	monitor	0
🖨️	printer	computer	0
⌨️	keyboard	computer	0
🖱️	computer mouse		0
🖲️	trackball	computer	0
💽	computer disk	minidisk|optical	0
💾	floppy disk	computer	0
💿	optical disk	CD|blu-ray|computer|dvd	0
📀	dvd	Blu-ray|cd|computer|disk|optical	0
🧮	abacus	calculation|calculator	2
🎥	movie camera	bollywood|cinema|film|hollywood|record	0
🎞️	film frames	cinema|movie	0
📽️	film projector	cinema|movie|video	0
🎬	clapper board	action|movie	0
📺	television	tv|video	0
📷	camera	photo|selfie|snap|tbt|trip|video	0
📸	camera with flash	video	0
📹	video camera	camcorder|tbt	0
📼	videocassette	old|school|tape|vcr|vhs|video	0
🔍	magnifying glass tilted left	lab|left-pointing|science|search|tool	0
🔎	magnifying glass tilted right	contact|lab|right-pointing|science|search|tool	0
🕯️	candle	light	0
💡	light bulb	comic|electric|idea	0
🔦	flashlight	electric|light|tool|torch	0
🏮	red paper lantern	bar|light|restaurant	0
🪔	diya lamp	light|oil	2
📔	notebook with decorative cover	book|decorated|education|school|writing	0
📕	closed book	education	0
📖	open book	education|fantasy|knowledge|library|novels|reading	0
📗	green book	education|fantasy|library|reading	0
📘	blue book	education|fantasy|library|reading	0
📙	orange book	education|fantasy|library|reading	0
📚	books	book|education|fantasy|knowledge|library|novels|reading|school|study	0
📓	notebook		0
📒	ledger	notebook	0
📃	page with curl	document|paper	0
📜	scroll	paper	0
📄	page facing up	document|paper	0
📰	newspaper	communication|news|paper	0
🗞️	rolled-up newspaper	news|paper|rolled	0
📑	bookmark tabs	mark|marker	0
🔖	bookmark	mark	0
🏷️	label	tag	0
🪙	coin	dollar|euro|gold|metal|money|rich|silver|treasure	3
💰	money bag	bank|bet|billion|cash|cost|dollar|gold|million|moneybag|paid|paying|pot|rich|win	0
🪎	treasure chest	gem|gold|jewels|loot|money|prize|silver|valuables|wealth	4
💴	yen banknote	bank|bill|currency|money|note	0
💵	dollar banknote	bank|bill|currency|money|note	0
💶	euro banknote	100|bank|bill|currency|money|note|rich	0
💷	pound banknote	bank|bill|billion|cash|currency|money|note|pounds	0
💸	money with wings	bank|banknote|bill|billion|cash|dollar|fly|million|note|pay	0
💳	credit card	bank|cash|charge|money|pay	0
🧾	receipt	accounting|bookkeeping|evidence|invoice|proof	2
💹	chart increasing with yen	bank|currency|graph|growth|market|money|rise|trend|upward	0
✉️	envelope	e-mail|email|letter	0
📧	e-mail	email|letter|mail	0
📨	incoming envelope	delivering|e-mail|email|letter|mail|receive|sent	0
📩	envelope with arrow	communication|down|e-mail|email|letter|mail|outgoing|send|sent	0
📤	outbox tray	box|email|letter|mail|sent	0
📥	inbox tray	box|email|letter|mail|receive|zero	0
📦	package	box|communication|delivery|parcel|shipping	0
📫	closed mailbox with raised flag	communication|mail|postbox	0
📪	closed mailbox with lowered flag	mail|postbox	0
📬	open mailbox with raised flag	mail|postbox	0
📭	open mailbox with lowered flag	mail|postbox	0
📮	postbox	mail|mailbox	0
🗳️	ballot box with ballot		0
✏️	pencil		0
✒️	black nib	pen	0
🖋️	fountain pen		0
🖊️	pen	ballpoint	0
🖌️	paintbrush	painting	0
🖍️	crayon		0
📝	memo	communication|media|notes|pencil	0
💼	briefcase	office	0
📁	file folder		0
📂	open file folder		0
🗂️	card index dividers		0
📅	calendar	date	0
📆	tear-off calendar		0
🗒️	spiral notepad	note|pad	0
🗓️	spiral calendar	pad	0
📇	card index	old|rolodex|school	0
📈	chart increasing	data|graph|growth|right|trend|up|upward	0
📉	chart decreasing	data|down|downward|graph|negative|trend	0
📊	bar chart	data|graph	0
📋	clipboard	do|list|notes	0
📌	pushpin	collage|pin	0
📍	round pushpin	location|map|pin	0
📎	paperclip		0
🖇️	linked paperclips	link|paperclip	0
📏	straight ruler	angle|edge|math|straightedge	0
📐	triangular ruler	angle|math|rule|set|slide|triangle	0
✂️	scissors	cut|cutting|paper|tool	0
🗃️	card file box		0
🗄️	file cabinet	filing|paper	0
🗑️	wastebasket	can|garbage|trash|waste	0
🔒	locked	closed|lock|private	0
🔓	unlocked	cracked|lock|open|unlock	0
🔏	locked with pen	ink|lock|nib|privacy	0
🔐	locked with key	bike|closed|lock|secure	0
🔑	key	keys|lock|major|password|unlock	0
🗝️	old key	clue|lock	0
🔨	hammer	home|improvement|repairs|tool	0
🪓	axe	ax|chop|hatchet|split|wood	2
⛏️	pick	hammer|mining|tool	0
⚒️	hammer and pick	tool	0
🛠️	hammer and wrench	spanner|tool	0
🗡️	dagger	knife|weapon	0
⚔️	crossed swords	weapon	0
💣	bomb	boom|comic|dangerous|explosion|hot	0
🪃	boomerang	rebound|repercussion|weapon	3
🏹	bow and arrow	Sagittarius|archer|archery|tool|weapon|zodiac	0
🛡️	shield	weapon	0
🪚	carpentry saw	carpenter|cut|lumber|tool|trim	3
🔧	wrench	home|improvement|spanner|tool	0
🪛	screwdriver	flathead|handy|screw|tool	3
🔩	nut and bolt	home|improvement|tool	0
⚙️	gear	cog|cogwheel|tool	0
🗜️	clamp	compress|tool|vice	0
⚖️	balance scale	Libra|justice|scales|tool|weight|zodiac	0
🦯	white cane	accessibility|blind|probing	2
🔗	link	links	0
⛓️‍💥	broken chain	break|breaking|cuffs|freedom	3
⛓️	chains	chain	0
🪝	hook	catch|crook|curve|ensnare|point|selling	3
🧰	toolbox	box|chest|mechanic|red|tool	2
🧲	magnet	attraction|horseshoe|magnetic|negative|positive|shape|u	2
🪜	ladder	climb|rung|step	3
🪏	shovel	bury|dig|garden|hole|plant|scoop|snow|spade	4
⚗️	alembic	chemistry|tool	0
🧪	test tube	chemist|chemistry|experiment|lab|science	2
🧫	petri dish	bacteria|biologist|biology|culture|lab	2
🧬	dna	biologist|evolution|gene|genetics|life	2
🔬	microscope	experiment|lab|science|tool	0
🔭	telescope	contact|extraterrestrial|science|tool	0
📡	satellite antenna	aliens|contact|dish|science	0
💉	syringe	doctor|flu|medicine|needle|shot|sick|tool|vaccination	0
🩸	drop of blood	bleed|donation|injury|medicine|menstruation	2
💊	pill	doctor|drugs|medicated|medicine|pills|sick|vitamin	0
🩹	adhesive bandage		2
🩼	crutch	aid|cane|disability|help|hurt|injured|mobility|stick	3
🩺	stethoscope	doctor|heart|medicine	2
🩻	x-ray	bones|doctor|medical|skeleton|skull|xray	3
🚪	door	back|closet|front	0
🛗	elevator	accessibility|hoist|lift	3
🪞	mirror	makeup|reflection|reflector|speculum	3
🪟	window	air|frame|fresh|opening|transparent|view	3
🛏️	bed	hotel|sleep	0
🛋️	couch and lamp	hotel	0
🪑	chair	seat|sit	2
🚽	toilet	bathroom	0
🪠	plunger	cup|force|plumber|poop|suction|toilet	3
🚿	shower	water	0
🛁	bathtub	bath	0
🪤	mouse trap	bait|cheese|lure|mousetrap|snare	3
🪒	razor	sharp|shave	2
🧴	lotion bottle	moisturizer|shampoo|sunscreen	2
🧷	safety pin	diaper|punk|rock	2
🧹	broom	cleaning|sweeping|witch	2
🧺	basket	farming|laundry|picnic	2
🧻	roll of paper	toilet|towels	2
🪣	bucket	cask|pail|vat	3
🧼	soap	bar|bathing|clean|cleaning|lather|soapdish	2
🫧	bubbles	bubble|burp|clean|floating|pearl|soap|underwater	3
🪥	toothbrush	bathroom|brush|clean|dental|hygiene|teeth|toiletry	3
🧽	sponge	absorbing|cleaning|porous|soak	2
🧯	fire extinguisher	extinguish|quench	2
🛒	shopping cart	trolley	1
🚬	cigarette	smoking	0
⚰️	coffin	dead|death|vampire	0
🪦	headstone	cemetery|dead|grave|graveyard|memorial|rip|tomb|tombstone	3
⚱️	funeral urn	ashes|death	0
🧿	nazar amulet	bead|blue|charm|evil-eye|talisman	2
🪬	hamsa	Fatima|Mary|Miriam|amulet|fortune|guide|hand|palm|protect|protection	3
🗿	moai	face|moyai|statue|stoneface|travel	0
🪧	placard	card|demonstration|notice|picket|plaque|protest|sign	3
🪪	identification card	ID|credentials|document|license|security	3
symbols
🏧	ATM sign	automated|bank|cash|money|teller	0
🚮	litter in bin sign	litterbin	0
🚰	potable water	drinking	0
♿	wheelchair symbol	access|handicap	0
🚹	men’s room	WC|bathroom|lavatory|man|restroom|toilet	0
🚺	women’s room	WC|bathroom|lavatory|restroom|toilet|woman	0
🚻	restroom	WC|bathroom|lavatory|toilet	0
🚼	baby symbol	changing	0
🚾	water closet	WC|bathroom|lavatory|restroom|toilet	0
🛂	passport control		0
🛃	customs	packing	0
🛄	baggage claim	arrived|bags|case|checked|journey|packing|plane|ready|travel|trip	0
🛅	left luggage	baggage|case|locker	0
⚠️	warning	caution	0
🚸	children crossing	child|pedestrian|traffic	0
⛔	no entry	do|fail|forbidden|not|pass|prohibited|traffic	0
🚫	prohibited	entry|forbidden|no|not|smoke	0
🚳	no bicycles	bicycle|bike|forbidden|not|prohibited	0
🚭	no smoking	forbidden|not|prohibited|smoke	0
🚯	no littering	forbidden|litter|not|prohibited	0
🚱	non-potable water	dry|non-drinking|prohibited	0
🚷	no pedestrians	forbidden|not|pedestrian|prohibited	0
📵	no mobile phones	cell|forbidden|not|phone|prohibited|telephone	0
🔞	no one under eighteen	18|age|forbidden|not|prohibited|restriction|underage	0
☢️	radioactive	sign	0
☣️	biohazard	sign	0
⬆️	up arrow	cardinal|direction|north	0
↗️	up-right arrow	direction|intercardinal|northeast	0
➡️	right arrow	cardinal|direction|east	0
↘️	down-right arrow	direction|intercardinal|southeast	0
⬇️	down arrow	cardinal|direction|south	0
↙️	down-left arrow	direction|intercardinal|southwest	0
⬅️	left arrow	cardinal|direction|west	0
↖️	up-left arrow	direction|intercardinal|northwest	0
↕️	up-down arrow		0
↔️	left-right arrow		0
↩️	right arrow curving left		0
↪️	left arrow curving right		0
⤴️	right arrow curving up		0
⤵️	right arrow curving down		0
🔃	clockwise vertical arrows	arrow|refresh|reload	0
🔄	counterclockwise arrows button	again|anticlockwise|arrow|deja|refresh|rewindershins|vu	0
🔙	BACK arrow		0
🔚	END arrow		0
🔛	ON! arrow	mark	0
🔜	SOON arrow	brb|omw	0
🔝	TOP arrow	homie|up	0
🛐	place of worship	pray|religion	0
⚛️	atom symbol	atheist	0
🕉️	om	Hindu|religion	0
✡️	star of David	Jew|Jewish|judaism|religion	0
☸️	wheel of dharma	Buddhist|religion	0
☯️	yin yang	difficult|lives|religion|tao|taoist|total|yinyang	0
✝️	latin cross	Christian|christ|religion	0
☦️	orthodox cross	Christian|religion	0
☪️	star and crescent	Muslim|islam|ramadan|religion	0
☮️	peace symbol	healing|peaceful	0
🕎	menorah	candelabrum|candlestick|hanukkah|jewish|judaism|religion	0
🔯	dotted six-pointed star	fortune|jewish|judaism	0
🪯	khanda	Deg|Fateh|Khalsa|Sikh|Sikhism|Tegh|religion	3
♈	Aries	horoscope|ram|zodiac	0
♉	Taurus	bull|horoscope|ox|zodiac	0
♊	Gemini	horoscope|twins|zodiac	0
♋	Cancer	crab|horoscope|zodiac	0
♌	Leo	horoscope|lion|zodiac	0
♍	Virgo	horoscope|zodiac	0
♎	Libra	balance|horoscope|justice|scales|zodiac	0
♏	Scorpio	Scorpius|horoscope|scorpion|zodiac	0
♐	Sagittarius	archer|horoscope|zodiac	0
♑	Capricorn	goat|horoscope|zodiac	0
♒	Aquarius	bearer|horoscope|water|zodiac	0
♓	Pisces	fish|horoscope|zodiac	0
⛎	Ophiuchus	bearer|serpent|snake|zodiac	0
🔀	shuffle tracks button	arrow|crossed	0
🔁	repeat button	arrow|clockwise	0
🔂	repeat single button	arrow|clockwise|once	0
▶️	play button	arrow|right|triangle	0
⏩	fast-forward button	arrow|double|fast|forward	0
⏭️	next track button	arrow|scene|triangle	0
⏯️	play or pause button	arrow|right|triangle	0
◀️	reverse button	arrow|left|triangle	0
⏪	fast reverse button	arrow|double|rewind	0
⏮️	last track button	arrow|previous|scene|triangle	0
🔼	upwards button	arrow|red|up	0
⏫	fast up button	arrow|double	0
🔽	downwards button	arrow|down|red	0
⏬	fast down button	arrow|double	0
⏸️	pause button	bar|double|vertical	0
⏹️	stop button	square	0
⏺️	record button	circle	0
⏏️	eject button		0
🎦	cinema	camera|film|movie	0
🔅	dim button	brightness|low	0
🔆	bright button	brightness|light	0
📶	antenna bars	bar|cell|communication|mobile|phone|signal|telephone	0
🛜	wireless	broadband|computer|connectivity|hotspot|internet|network|router|smartphone|wi-fi|wifi|wlan	3
📳	vibration mode	cell|communication|mobile|phone|telephone	0
📴	mobile phone off	cell|telephone	0
♀️	female sign	woman	1
♂️	male sign	man	1
⚧️	transgender symbol		3
✖️	multiply	cancel|multiplication|sign|x|×	0
➕	plus	+	0
➖	minus	-|heavy|math|sign|−	0
➗	divide	division|heavy|math|sign|÷	0
🟰	heavy equals sign	answer|equal|equality|math	3
♾️	infinity	forever|unbounded|universal	2
‼️	double exclamation mark	!|!!|bangbang|punctuation	0
⁉️	exclamation question mark	!|!?|?|interrobang|punctuation	0
❓	red question mark	?|punctuation	0
❔	white question mark	?|outlined|punctuation	0
❕	white exclamation mark	!|bang|outlined|punctuation	0
❗	red exclamation mark	!|bang|punctuation	0
〰️	wavy dash	punctuation	0
💱	currency exchange	bank|money	0
💲	heavy dollar sign	billion|cash|charge|currency|million|money|pay	0
⚕️	medical symbol	aesculapius|medicine|staff	1
♻️	recycling symbol	recycle	0
⚜️	fleur-de-lis	knights	0
🔱	trident emblem	anchor|poseidon|ship|tool	0
📛	name badge		0
🔰	Japanese symbol for beginner	chevron|green|leaf|tool|yellow	0
⭕	hollow red circle	heavy|large|o	0
✅	check mark button	checked|checkmark|complete|completed|done|fixed|tick|✓	0
☑️	check box with check	ballot|checked|done|off|tick|✓	0
✔️	check mark	checked|checkmark|done|heavy|tick|✓	0
❌	cross mark	cancel|multiplication|multiply|x|×	0
❎	cross mark button	multiplication|multiply|square|x|×	0
➰	curly loop	curl	0
➿	double curly loop	curl	0
〽️	part alternation mark		0
✳️	eight-spoked asterisk	*	0
✴️	eight-pointed star	*	0
❇️	sparkle	*	0
©️	copyright	C	0
®️	registered	R	0
™️	trade mark	TM|trademark	0
🫟	splatter	drip|holi|ink|liquid|mess|paint|spill|stain	4
#️⃣	keycap: #	keycap	0
*️⃣	keycap: *	keycap	1
0️⃣	keycap: 0	keycap|zero	0
1️⃣	keycap: 1	keycap|one	0
2️⃣	keycap: 2	keycap|two	0
3️⃣	keycap: 3	keycap|three	0
4️⃣	keycap: 4	four|keycap	0
5️⃣	keycap: 5	five|keycap	0
6️⃣	keycap: 6	keycap|six	0
7️⃣	keycap: 7	keycap|seven	0
8️⃣	keycap: 8	eight|keycap	0
9️⃣	keycap: 9	keycap|nine	0
🔟	keycap: 10	keycap	0
🔠	input latin uppercase	ABCD|letters	0
🔡	input latin lowercase	abcd|letters	0
🔢	input numbers	1234	0
🔣	input symbols	%|&|♪|〒	0
🔤	input latin letters	abc|alphabet	0
🅰️	A button (blood type)	blood|type	0
🆎	AB button (blood type)	blood|type	0
🅱️	B button (blood type)	blood|type	0
🆑	CL button		0
🆒	COOL button		0
🆓	FREE button		0
ℹ️	information	I	0
🆔	ID button	identity	0
Ⓜ️	circled M	circle	0
🆕	NEW button		0
🆖	NG button		0
🅾️	O button (blood type)	blood|type	0
🆗	OK button	okay	0
🅿️	P button	parking	0
🆘	SOS button	help	0
🆙	UP! button	UP|mark	0
🆚	VS button	versus	0
🈁	Japanese “here” button	here|katakana	0
🈂️	Japanese “service charge” button	charge|katakana|service	0
🈷️	Japanese “monthly amount” button	amount|ideograph|monthly	0
🈶	Japanese “not free of charge” button	charge|ideograph|not	0
🈯	Japanese “reserved” button	ideograph|reserved	0
🉐	Japanese “bargain” button	bargain|ideograph	0
🈹	Japanese “discount” button	discount|ideograph	0
🈚	Japanese “free of charge” button	charge|free|ideograph	0
🈲	Japanese “prohibited” button	ideograph|prohibited	0
🉑	Japanese “acceptable” button	acceptable|ideograph	0
🈸	Japanese “application” button	application|ideograph	0
🈴	Japanese “passing grade” button	grade|ideograph|passing	0
🈳	Japanese “vacancy” button	ideograph|vacancy	0
㊗️	Japanese “congratulations” button	congratulations|ideograph	0
㊙️	Japanese “secret” button	ideograph|secret	0
🈺	Japanese “open for business” button	business|ideograph|open	0
🈵	Japanese “no vacancy” button	ideograph|no|vacancy	0
🔴	red circle	geometric	0
🟠	orange circle		2
🟡	yellow circle		2
🟢	green circle		2
🔵	blue circle	geometric	0
🟣	purple circle		2
🟤	brown circle		2
⚫	black circle	geometric	0
⚪	white circle	geometric	0
🟥	red square	card|penalty	2
🟧	orange square		2
🟨	yellow square	card|penalty	2
🟩	green square		2
🟦	blue square		2
🟪	purple square		2
🟫	brown square		2
⬛	black large square	geometric	0
⬜	white large square	geometric	0
◼️	black medium square	geometric	0
◻️	white medium square	geometric	0
◾	black medium-small square	geometric	0
◽	white medium-small square	geometric	0
▪️	black small square	geometric	0
▫️	white small square	geometric	0
🔶	large orange diamond	geometric	0
🔷	large blue diamond	geometric	0
🔸	small orange diamond	geometric	0
🔹	small blue diamond	geometric	0
🔺	red triangle pointed up	geometric	0
🔻	red triangle pointed down	geometric	0
💠	diamond with a dot	comic|geometric	0
🔘	radio button	geometric	0
🔳	white square button	geometric|outlined	0
🔲	black square button	geometric	0
flags
🏁	chequered flag	checkered|finish|flags|game|race|racing|sport|win	0
🚩	triangular flag	construction|golf|post	0
🎌	crossed flags	Japanese|celebration|cross	0
🏴	black flag	waving	0
🏳️	white flag	waving	0
🏳️‍🌈	rainbow flag	bisexual|gay|genderqueer|glbt|glbtq|lesbian|lgbt|lgbtq|lgbtqia|pride|queer|trans|transgender	1
🏳️‍⚧️	transgender flag	blue|light|pink|white	3
🏴‍☠️	pirate flag	Jolly|Roger|plunder|treasure	2
🇦🇨	flag: Ascension Island	AC|flag	1
🇦🇩	flag: Andorra	AD|flag	1
🇦🇪	flag: United Arab Emirates	AE|flag	1
🇦🇫	flag: Afghanistan	AF|flag	1
🇦🇬	flag: Antigua & Barbuda	AG|flag	1
🇦🇮	flag: Anguilla	AI|flag	1
🇦🇱	flag: Albania	AL|flag	1
🇦🇲	flag: Armenia	AM|flag	1
🇦🇴	flag: Angola	AO|flag	1
🇦🇶	flag: Antarctica	AQ|flag	1
🇦🇷	flag: Argentina	AR|flag	1
🇦🇸	flag: American Samoa	AS|flag	1
🇦🇹	flag: Austria	AT|flag	1
🇦🇺	flag: Australia	AU|flag	1
🇦🇼	flag: Aruba	AW|flag	1
🇦🇽	flag: Åland Islands	AX|flag	1
🇦🇿	flag: Azerbaijan	AZ|flag	1
🇧🇦	flag: Bosnia & Herzegovina	BA|flag	1
🇧🇧	flag: Barbados	BB|flag	1
🇧🇩	flag: Bangladesh	BD|flag	1
🇧🇪	flag: Belgium	BE|flag	1
🇧🇫	flag: Burkina Faso	BF|flag	1
🇧🇬	flag: Bulgaria	BG|flag	1
🇧🇭	flag: Bahrain	BH|flag	1
🇧🇮	flag: Burundi	BI|flag	1
🇧🇯	flag: Benin	BJ|flag	1
🇧🇱	flag: St. Barthélemy	BL|flag	1
🇧🇲	flag: Bermuda	BM|flag	1
🇧🇳	flag: Brunei	BN|flag	1
🇧🇴	flag: Bolivia	BO|flag	1
🇧🇶	flag: Caribbean Netherlands	BQ|flag	1
🇧🇷	flag: Brazil	BR|flag	1
🇧🇸	flag: Bahamas	BS|flag	1
🇧🇹	flag: Bhutan	BT|flag	1
🇧🇻	flag: Bouvet Island	BV|flag	1
🇧🇼	flag: Botswana	BW|flag	1
🇧🇾	flag: Belarus	BY|flag	1
🇧🇿	flag: Belize	BZ|flag	1
🇨🇦	flag: Canada	CA|flag	1
🇨🇨	flag: Cocos (Keeling) Islands	CC|flag	1
🇨🇩	flag: Congo - Kinshasa	CD|flag	1
🇨🇫	flag: Central African Republic	CF|flag	1
🇨🇬	flag: Congo - Brazzaville	CG|flag	1
🇨🇭	flag: Switzerland	CH|flag	1
🇨🇮	flag: Côte d’Ivoire	CI|flag	1
🇨🇰	flag: Cook Islands	CK|flag	1
🇨🇱	flag: Chile	CL|flag	1
🇨🇲	flag: Cameroon	CM|flag	1
🇨🇳	flag: China	CN|flag	0
🇨🇴	flag: Colombia	CO|flag	1
🇨🇵	flag: Clipperton Island	CP|flag	1
🇨🇶	flag: Sark	CQ|flag	4
🇨🇷	flag: Costa Rica	CR|flag	1
🇨🇺	flag: Cuba	CU|flag	1
🇨🇻	flag: Cape Verde	CV|flag	1
🇨🇼	flag: Curaçao	CW|flag	1
🇨🇽	flag: Christmas Island	CX|flag	1
🇨🇾	flag: Cyprus	CY|flag	1
🇨🇿	flag: Czechia	CZ|flag	1
🇩🇪	flag: Germany	DE|flag	0
🇩🇬	flag: Diego Garcia	DG|flag	1
🇩🇯	flag: Djibouti	DJ|flag	1
🇩🇰	flag: Denmark	DK|flag	1
🇩🇲	flag: Dominica	DM|flag	1
🇩🇴	flag: Dominican Republic	DO|flag	1
🇩🇿	flag: Algeria	DZ|flag	1
🇪🇦	flag: Ceuta & Melilla	EA|flag	1
🇪🇨	flag: Ecuador	EC|flag	1
🇪🇪	flag: Estonia	EE|flag	1
🇪🇬	flag: Egypt	EG|flag	1
🇪🇭	flag: Western Sahara	EH|flag	1
🇪🇷	flag: Eritrea	ER|flag	1
🇪🇸	flag: Spain	ES|flag	0
🇪🇹	flag: Ethiopia	ET|flag	1
🇪🇺	flag: European Union	EU|flag	1
🇫🇮	flag: Finland	FI|flag	1
🇫🇯	flag: Fiji	FJ|flag	1
🇫🇰	flag: Falkland Islands	FK|flag	1
🇫🇲	flag: Micronesia	FM|flag	1
🇫🇴	flag: Faroe Islands	FO|flag	1
🇫🇷	flag: France	FR|flag	0
🇬🇦	flag: Gabon	GA|flag	1
🇬🇧	flag: United Kingdom	GB|flag	0
🇬🇩	flag: Grenada	GD|flag	1
🇬🇪	flag: Georgia	GE|flag	1
🇬🇫	flag: French Guiana	GF|flag	1
🇬🇬	flag: Guernsey	GG|flag	1
🇬🇭	flag: Ghana	GH|flag	1
🇬🇮	flag: Gibraltar	GI|flag	1
🇬🇱	flag: Greenland	GL|flag	1
🇬🇲	flag: Gambia	GM|flag	1
🇬🇳	flag: Guinea	GN|flag	1
🇬🇵	flag: Guadeloupe	GP|flag	1
🇬🇶	flag: Equatorial Guinea	GQ|flag	1
🇬🇷	flag: Greece	GR|flag	1
🇬🇸	flag: South Georgia & South Sandwich Islands	GS|flag	1
🇬🇹	flag: Guatemala	GT|flag	1
🇬🇺	flag: Guam	GU|flag	1
🇬🇼	flag: Guinea-Bissau	GW|flag	1
🇬🇾	flag: Guyana	GY|flag	1
🇭🇰	flag: Hong Kong SAR China	HK|flag	1
🇭🇲	flag: Heard Island & McDonald Islands	HM|flag	1
🇭🇳	flag: Honduras	HN|flag	1
🇭🇷	flag: Croatia	HR|flag	1
🇭🇹	flag: Haiti	HT|flag	1
🇭🇺	flag: Hungary	HU|flag	1
🇮🇨	flag: Canary Islands	IC|flag	1
🇮🇩	flag: Indonesia	ID|flag	1
🇮🇪	flag: Ireland	IE|flag	1
🇮🇱	flag: Israel	IL|flag	1
🇮🇲	flag: Isle of Man	IM|flag	1
🇮🇳	flag: India	IN|flag	1
🇮🇴	flag: British Indian Ocean Territory	IO|flag	1
🇮🇶	flag: Iraq	IQ|flag	1
🇮🇷	flag: Iran	IR|flag	1
🇮🇸	flag: Iceland	IS|flag	1
🇮🇹	flag: Italy	IT|flag	0
🇯🇪	flag: Jersey	JE|flag	1
🇯🇲	flag: Jamaica	JM|flag	1
🇯🇴	flag: Jordan	JO|flag	1
🇯🇵	flag: Japan	JP|flag	0
🇰🇪	flag: Kenya	KE|flag	1
🇰🇬	flag: Kyrgyzstan	KG|flag	1
🇰🇭	flag: Cambodia	KH|flag	1
🇰🇮	flag: Kiribati	KI|flag	1
🇰🇲	flag: Comoros	KM|flag	1
🇰🇳	flag: St. Kitts & Nevis	KN|flag	1
🇰🇵	flag: North Korea	KP|flag	1
🇰🇷	flag: South Korea	KR|flag	0
🇰🇼	flag: Kuwait	KW|flag	1
🇰🇾	flag: Cayman Islands	KY|flag	1
🇰🇿	flag: Kazakhstan	KZ|flag	1
🇱🇦	flag: Laos	LA|flag	1
🇱🇧	flag: Lebanon	LB|flag	1
🇱🇨	flag: St. Lucia	LC|flag	1
🇱🇮	flag: Liechtenstein	LI|flag	1
🇱🇰	flag: Sri Lanka	LK|flag	1
🇱🇷	flag: Liberia	LR|flag	1
🇱🇸	flag: Lesotho	LS|flag	1
🇱🇹	flag: Lithuania	LT|flag	1
🇱🇺	flag: Luxembourg	LU|flag	1
🇱🇻	flag: Latvia	LV|flag	1
🇱🇾	flag: Libya	LY|flag	1
🇲🇦	flag: Morocco	MA|flag	1
🇲🇨	flag: Monaco	MC|flag	1
🇲🇩	flag: Moldova	MD|flag	1
🇲🇪	flag: Montenegro	ME|flag	1
🇲🇫	flag: St. Martin	MF|flag	1
🇲🇬	flag: Madagascar	MG|flag	1
🇲🇭	flag: Marshall Islands	MH|flag	1
🇲🇰	flag: North Macedonia	MK|flag	1
🇲🇱	flag: Mali	ML|flag	1
🇲🇲	flag: Myanmar (Burma)	MM|flag	1
🇲🇳	flag: Mongolia	MN|flag	1
🇲🇴	flag: Macao SAR China	MO|flag	1
🇲🇵	flag: Northern Mariana Islands	MP|flag	1
🇲🇶	flag: Martinique	MQ|flag	1
🇲🇷	flag: Mauritania	MR|flag	1
🇲🇸	flag: Montserrat	MS|flag	1
🇲🇹	flag: Malta	MT|flag	1
🇲🇺	flag: Mauritius	MU|flag	1
🇲🇻	flag: Maldives	MV|flag	1
🇲🇼	flag: Malawi	MW|flag	1
🇲🇽	flag: Mexico	MX|flag	1
🇲🇾	flag: Malaysia	MY|flag	1
🇲🇿	flag: Mozambique	MZ|flag	1
🇳🇦	flag: Namibia	NA|flag	1
🇳🇨	flag: New Caledonia	NC|flag	1
🇳🇪	flag: Niger	NE|flag	1
🇳🇫	flag: Norfolk Island	NF|flag	1
🇳🇬	flag: Nigeria	NG|flag	1
🇳🇮	flag: Nicaragua	NI|flag	1
🇳🇱	flag: Netherlands	NL|flag	1
🇳🇴	flag: Norway	NO|flag	1
🇳🇵	flag: Nepal	NP|flag	1
🇳🇷	flag: Nauru	NR|flag	1
🇳🇺	flag: Niue	NU|flag	1
🇳🇿	flag: New Zealand	NZ|flag	1
🇴🇲	flag: Oman	OM|flag	1
🇵🇦	flag: Panama	PA|flag	1
🇵🇪	flag: Peru	PE|flag	1
🇵🇫	flag: French Polynesia	PF|flag	1
🇵🇬	flag: Papua New Guinea	PG|flag	1
🇵🇭	flag: Philippines	PH|flag	1
🇵🇰	flag: Pakistan	PK|flag	1
🇵🇱	flag: Poland	PL|flag	1
🇵🇲	flag: St. Pierre & Miquelon	PM|flag	1
🇵🇳	flag: Pitcairn Islands	PN|flag	1
🇵🇷	flag: Puerto Rico	PR|flag	1
🇵🇸	flag: Palestinian Territories	PS|flag	1
🇵🇹	flag: Portugal	PT|flag	1
🇵🇼	flag: Palau	PW|flag	1
🇵🇾	flag: Paraguay	PY|flag	1
🇶🇦	flag: Qatar	QA|flag	1
🇷🇪	flag: Réunion	RE|flag	1
🇷🇴	flag: Romania	RO|flag	1
🇷🇸	flag: Serbia	RS|flag	1
🇷🇺	flag: Russia	RU|flag	0
🇷🇼	flag: Rwanda	RW|flag	1
🇸🇦	flag: Saudi Arabia	SA|flag	1
🇸🇧	flag: Solomon Islands	SB|flag	1
🇸🇨	flag: Seychelles	SC|flag	1
🇸🇩	flag: Sudan	SD|flag	1
🇸🇪	flag: Sweden	SE|flag	1
🇸🇬	flag: Singapore	SG|flag	1
🇸🇭	flag: St. Helena, Ascension & Tristan da Cunha	SH|flag	1
🇸🇮	flag: Slovenia	SI|flag	1
🇸🇯	flag: Svalbard & Jan Mayen	SJ|flag	1
🇸🇰	flag: Slovakia	SK|flag	1
🇸🇱	flag: Sierra Leone	SL|flag	1
🇸🇲	flag: San Marino	SM|flag	1
🇸🇳	flag: Senegal	SN|flag	1
🇸🇴	flag: Somalia	SO|flag	1
🇸🇷	flag: Suriname	SR|flag	1
🇸🇸	flag: South Sudan	SS|flag	1
🇸🇹	flag: São Tomé & Príncipe	ST|flag	1
🇸🇻	flag: El Salvador	SV|flag	1
🇸🇽	flag: Sint Maarten	SX|flag	1
🇸🇾	flag: Syria	SY|flag	1
🇸🇿	flag: Eswatini	SZ|flag	1
🇹🇦	flag: Tristan da Cunha	TA|flag	1
🇹🇨	flag: Turks & Caicos Islands	TC|flag	1
🇹🇩	flag: Chad	TD|flag	1
🇹🇫	flag: French Southern and Antarctic Lands	TF|flag	1
🇹🇬	flag: Togo	TG|flag	1
🇹🇭	flag: Thailand	TH|flag	1
🇹🇯	flag: Tajikistan	TJ|flag	1
🇹🇰	flag: Tokelau	TK|flag	1
🇹🇱	flag: Timor-Leste	TL|flag	1
🇹🇲	flag: Turkmenistan	TM|flag	1
🇹🇳	flag: Tunisia	TN|flag	1
🇹🇴	flag: Tonga	TO|flag	1
🇹🇷	flag: Türkiye	TR|flag	1
🇹🇹	flag: Trinidad & Tobago	TT|flag	1
🇹🇻	flag: Tuvalu	TV|flag	1
🇹🇼	flag: Taiwan	TW|flag	1
🇹🇿	flag: Tanzania	TZ|flag	1
🇺🇦	flag: Ukraine	UA|flag	1
🇺🇬	flag: Uganda	UG|flag	1
🇺🇲	flag: U.S. Outlying Islands	UM|flag	1
🇺🇳	flag: United Nations	UN|flag	1
🇺🇸	flag: United States	US|flag	0
🇺🇾	flag: Uruguay	UY|flag	1
🇺🇿	flag: Uzbekistan	UZ|flag	1
🇻🇦	flag: Vatican City	VA|flag	1
🇻🇨	flag: St. Vincent & Grenadines	VC|flag	1
🇻🇪	flag: Venezuela	VE|flag	1
🇻🇬	flag: British Virgin Islands	VG|flag	1
🇻🇮	flag: U.S. Virgin Islands	VI|flag	1
🇻🇳	flag: Vietnam	VN|flag	1
🇻🇺	flag: Vanuatu	VU|flag	1
🇼🇫	flag: Wallis & Futuna	WF|flag	1
🇼🇸	flag: Samoa	WS|flag	1
🇽🇰	flag: Kosovo	XK|flag	1
🇾🇪	flag: Yemen	YE|flag	1
🇾🇹	flag: Mayotte	YT|flag	1
🇿🇦	flag: South Africa	ZA|flag	1
🇿🇲	flag: Zambia	ZM|flag	1
🇿🇼	flag: Zimbabwe	ZW|flag	1
🏴󠁧󠁢󠁥󠁮󠁧󠁿	flag: England	flag|gbeng	1
🏴󠁧󠁢󠁳󠁣󠁴󠁿	flag: Scotland	flag|gbsct	1
🏴󠁧󠁢󠁷󠁬󠁳󠁿	flag: Wales	flag|gbwls	1`
