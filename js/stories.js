(function () {
  var SM = (window.SM = window.SM || {});

  SM.STORIES = [
    {
      id: 'rainbow-key',
      title: 'The Rainbow Key',
      topic: 'Colors',
      level: 'Easy',
      tone: 'sun',
      cast: { Lumi: 1.3, Key: 1.6, Cloud: 1.15, Bat: 0.8 },
      start: 'meadow',
      stages: [
        { icon: '🌼', name: 'Meadow' },
        { icon: '🧭', name: 'Two paths' },
        { icon: '❓', name: 'Surprise' },
        { icon: '🚪', name: 'Magic door' },
        { icon: '⭐', name: 'Star garden' }
      ],
      scenes: {
        meadow: {
          stage: 0,
          lines: [
            { t: 'Lumi the little {dragon} wakes up in a {sunny} meadow.' },
            { t: 'A golden {key} falls from the sky!' },
            { who: 'Lumi', t: 'Wow! A magic key!' }
          ],
          words: ['dragon', 'sunny', 'key'],
          quest: {
            kind: 'say',
            ask: 'Say hello to Lumi!',
            vi: 'Chào bạn Lumi nào!',
            say: 'Hello, Lumi!',
            keys: ['hello'],
            options: ['Hello, Lumi!', 'Goodbye, Lumi!', 'Good night, Lumi!'],
            praise: 'Lumi waves back at you!'
          },
          next: 'paths'
        },
        paths: {
          stage: 1,
          lines: [
            { t: 'The key can {fly}! It stops where the {path} splits in two.' },
            { t: 'One way smells sweet. One way sparkles in the dark.' },
            { who: 'Key', t: '{Follow|follow} me! Are you ready to go?' }
          ],
          words: ['fly', 'path', 'follow'],
          quest: {
            kind: 'say',
            ask: 'Tell the key you are ready!',
            vi: 'Nói “Đi thôi!” bằng tiếng Anh nhé.',
            say: 'Let’s go!',
            keys: ['go'],
            options: ['Let’s go!', 'Let’s sleep!', 'Let’s eat!'],
            praise: 'The key spins. Time to choose!'
          },
          ways: [
            { to: 'candy', name: 'Candy Rainbow', vi: 'Cầu Vồng Kẹo Ngọt' },
            { to: 'cave', name: 'Crystal Cave', vi: 'Hang Động Pha Lê' }
          ]
        },
        candy: {
          stage: 2,
          icon: '🌈',
          name: 'Candy Rainbow',
          lines: [
            { t: 'The {rainbow} is made of sweet {candy}!' },
            { t: 'Red, {yellow} and blue stripes shine.' },
            { who: 'Cloud', t: 'Look up, Lumi! What color is the sun?' }
          ],
          words: ['rainbow', 'candy', 'yellow'],
          quest: {
            kind: 'answer',
            ask: 'Answer the cloud!',
            vi: 'Mặt trời màu gì nhỉ?',
            question: 'What color is the sun?',
            model: 'It is yellow.',
            keys: ['yellow'],
            alts: { yellow: ['yello', 'jello', 'yellows', 'yeller'] },
            options: ['💛 Yellow', '💙 Blue', '❤️ Red'],
            praise: 'Yes! The sun is yellow.'
          },
          next: 'door'
        },
        cave: {
          stage: 2,
          icon: '💎',
          name: 'Crystal Cave',
          lines: [
            { t: 'The {cave} is dark and quiet.' },
            { t: '{Purple|purple} {crystals|crystal} glow like little stars.' },
            { who: 'Bat', t: 'Psst! What color are the crystals?' }
          ],
          words: ['cave', 'crystal', 'purple'],
          quest: {
            kind: 'answer',
            ask: 'Answer the sleepy bat!',
            vi: 'Pha lê màu gì nhỉ?',
            question: 'What color are the crystals?',
            model: 'They are purple.',
            keys: ['purple'],
            alts: { purple: ['people', 'perple', 'purpur', 'papal', 'purples'] },
            options: ['💜 Purple', '💚 Green', '🧡 Orange'],
            praise: 'Yes! The crystals are purple.'
          },
          next: 'door'
        },
        door: {
          stage: 3,
          lines: [
            { t: 'At the end of the path stands a big blue {door}.' },
            { t: 'The key starts to dance. It is {magic}!' },
            { who: 'Key', t: 'Say the magic words to {open} it!' }
          ],
          words: ['door', 'magic', 'open'],
          quest: {
            kind: 'say',
            ask: 'Say the magic words!',
            vi: 'Đọc câu thần chú để mở cửa!',
            say: 'Open the door, please!',
            keys: ['open', 'door'],
            must: ['open'],
            alts: { open: ['oven', 'opened', 'hoping'], door: ['doll', 'dor', 'dough', 'store'] },
            options: ['Open the door, please!', 'Close the door, please!', 'Paint the door, please!'],
            praise: 'Click! The door swings open.'
          },
          next: 'garden'
        },
        garden: {
          stage: 4,
          lines: [
            { t: 'The door opens. Inside is a {garden} full of stars.' },
            { t: 'New {friends|friend} run to say hello.' },
            { who: 'Lumi', t: 'We did it! I am so {happy}!' }
          ],
          words: ['garden', 'friend', 'happy'],
          quest: {
            kind: 'say',
            ask: 'Tell Lumi how you feel!',
            vi: 'Nói cho Lumi biết bạn đang vui!',
            say: 'I am happy!',
            keys: ['happy'],
            alts: { happy: ['happi', 'hippy', 'heavy', 'hobby', 'appy'] },
            options: ['I am happy!', 'I am sad!', 'I am cold!'],
            praise: 'Everyone is happy with you!'
          },
          end: true
        }
      }
    },
    {
      id: 'ocean-trip',
      title: 'Coco’s Ocean Trip',
      topic: 'Sea animals',
      level: 'Easy',
      tone: 'sky',
      cast: { Coco: 1.35, Whale: 0.7, Turtle: 0.9 },
      start: 'beach',
      stages: [
        { icon: '🏖️', name: 'Beach' },
        { icon: '🌊', name: 'Open sea' },
        { icon: '❓', name: 'Surprise' },
        { icon: '🏝️', name: 'Island' },
        { icon: '🎉', name: 'Party' }
      ],
      scenes: {
        beach: {
          stage: 0,
          lines: [
            { t: 'Coco the {crab} has a little red {boat}.' },
            { t: 'Today she will sail on the big blue {sea}.' },
            { who: 'Coco', t: 'All aboard! Are you ready?' }
          ],
          words: ['crab', 'boat', 'sea'],
          quest: {
            kind: 'say',
            ask: 'Tell Coco you are ready!',
            vi: 'Nói với Coco là bạn sẵn sàng rồi!',
            say: 'I am ready!',
            keys: ['ready'],
            alts: { ready: ['reddy', 'redy', 'steady', 'really', 'already'] },
            options: ['I am ready!', 'I am sleepy!', 'I am late!'],
            praise: 'The little boat sails away!'
          },
          next: 'waves'
        },
        waves: {
          stage: 1,
          lines: [
            { t: 'Splash! Little {fish} {jump} out of the water.' },
            { t: 'A whale sings far away. A turtle swims close by.' },
            { who: 'Coco', t: 'Look! How many fish can you {count}?' }
          ],
          words: ['fish', 'jump', 'count'],
          quest: {
            kind: 'answer',
            ask: 'Count the fish for Coco!',
            vi: 'Có mấy chú cá nhỉ?',
            question: 'How many fish can you count?',
            model: 'One, two, three! Three fish.',
            keys: ['three'],
            alts: { three: ['tree', 'free', 'thee', 'sri', 'trees'] },
            options: ['3️⃣ Three', '1️⃣ One', '5️⃣ Five'],
            praise: 'Three fish! Now choose a friend.'
          },
          ways: [
            { to: 'whale', name: 'The Whale', vi: 'Theo bạn Cá Voi' },
            { to: 'turtle', name: 'The Turtle', vi: 'Theo bạn Rùa' }
          ]
        },
        whale: {
          stage: 2,
          icon: '🐋',
          name: 'Whale',
          lines: [
            { t: 'The {whale} is very {big} and very kind.' },
            { t: 'It blows {water} high into the sky.' },
            { who: 'Whale', t: 'Hello, little crab! Am I big or small?' }
          ],
          words: ['whale', 'big', 'water'],
          quest: {
            kind: 'answer',
            ask: 'Answer the whale!',
            vi: 'Cá voi to hay nhỏ nhỉ?',
            question: 'Am I big or small?',
            model: 'You are big!',
            keys: ['big'],
            alts: { big: ['bigger', 'beg', 'bag', 'bick'] },
            options: ['🐋 Big', '🐜 Small', '📏 Thin'],
            praise: 'Yes! The whale is very big.'
          },
          next: 'island'
        },
        turtle: {
          stage: 2,
          icon: '🐢',
          name: 'Turtle',
          lines: [
            { t: 'The {turtle} is old and {slow}.' },
            { t: 'She has a round {green} shell.' },
            { who: 'Turtle', t: 'Good morning! What color is my shell?' }
          ],
          words: ['turtle', 'slow', 'green'],
          quest: {
            kind: 'answer',
            ask: 'Answer the turtle!',
            vi: 'Mai rùa màu gì nhỉ?',
            question: 'What color is my shell?',
            model: 'It is green.',
            keys: ['green'],
            alts: { green: ['grin', 'queen', 'clean', 'greens', 'grain'] },
            options: ['💚 Green', '💗 Pink', '💙 Blue'],
            praise: 'Yes! Her shell is green.'
          },
          next: 'island'
        },
        island: {
          stage: 3,
          lines: [
            { t: 'They find a tiny {island} with one tall {tree}.' },
            { t: 'Under the tree sits a {treasure} box. It is locked!' },
            { who: 'Coco', t: 'Count with me to open it!' }
          ],
          words: ['island', 'tree', 'treasure'],
          quest: {
            kind: 'say',
            ask: 'Count and open the box!',
            vi: 'Đếm một, hai, ba rồi mở hộp nào!',
            say: 'One, two, three, open!',
            keys: ['one', 'two', 'three', 'open'],
            must: ['open'],
            alts: { three: ['tree', 'free'], open: ['oven', 'opened'] },
            options: ['One, two, three, open!', 'One, two, three, sleep!', 'One, two, three, jump!'],
            praise: 'Pop! The treasure box opens.'
          },
          next: 'party'
        },
        party: {
          stage: 4,
          lines: [
            { t: 'The box is full of shiny {shells|shell}!' },
            { t: 'Everyone starts to {dance} on the warm {sand}.' },
            { who: 'Coco', t: 'One shell for you. Thank you, my friend!' }
          ],
          words: ['shell', 'dance', 'sand'],
          quest: {
            kind: 'say',
            ask: 'Say thank you to Coco!',
            vi: 'Cảm ơn bạn Coco nào!',
            say: 'Thank you, Coco!',
            keys: ['thank'],
            alts: { thank: ['thanks', 'tank', 'sank', 'think', 'thankyou', 'fank'] },
            options: ['Thank you, Coco!', 'Good night, Coco!', 'Sorry, Coco!'],
            praise: 'Coco gives you a happy wave!'
          },
          end: true
        }
      }
    },
    {
      id: 'lonely-moon',
      title: 'Zuzu and the Lonely Moon',
      topic: 'Space',
      level: 'Medium',
      tone: 'lilac',
      cast: { Zuzu: 1.4, Alien: 1.7, Comet: 1.2, Moon: 0.85 },
      start: 'night',
      stages: [
        { icon: '🌃', name: 'Night' },
        { icon: '🚀', name: 'Blast off' },
        { icon: '✨', name: 'Space' },
        { icon: '❓', name: 'Surprise' },
        { icon: '🌝', name: 'The moon' }
      ],
      scenes: {
        night: {
          stage: 0,
          lines: [
            { t: 'Zuzu the {robot} looks up at the {night} sky.' },
            { t: 'The {moon} looks sad and all alone.' },
            { who: 'Zuzu', t: 'Do not cry, Moon! I will visit you.' }
          ],
          words: ['robot', 'night', 'moon'],
          quest: {
            kind: 'say',
            ask: 'Cheer up the moon!',
            vi: 'An ủi Mặt Trăng nào!',
            say: 'I will help you!',
            keys: ['help'],
            alts: { help: ['helps', 'held', 'hell', 'hope', 'health', 'helped'] },
            options: ['I will help you!', 'I will paint you!', 'I will wash you!'],
            praise: 'Zuzu’s eyes light up!'
          },
          next: 'launch'
        },
        launch: {
          stage: 1,
          lines: [
            { t: 'Zuzu builds a tall red {rocket}.' },
            { t: 'The engine is {loud}. The ground starts to shake!' },
            { who: 'Zuzu', t: 'Count down with me. Then we go {up}!' }
          ],
          words: ['rocket', 'loud', 'up'],
          quest: {
            kind: 'say',
            ask: 'Count down with Zuzu!',
            vi: 'Đếm ngược cùng Zuzu: ba, hai, một!',
            say: 'Three, two, one, blast off!',
            keys: ['three', 'two', 'one', 'blast', 'off'],
            must: ['blast', 'off'],
            alts: { three: ['tree', 'free'], blast: ['blastoff', 'last', 'black', 'glass', 'blasts'], off: ['blastoff', 'of', 'up'] },
            options: ['Three, two, one, blast off!', 'One, two, three, sit down!', 'Three, two, one, good night!'],
            praise: 'Whoosh! Up goes the rocket.'
          },
          next: 'space'
        },
        space: {
          stage: 2,
          lines: [
            { t: '{Space|space} is dark and very quiet.' },
            { t: 'Bright {stars|star} shine near and {far}.' },
            { who: 'Zuzu', t: 'The moon is far away. What do you see?' }
          ],
          words: ['space', 'star', 'far'],
          quest: {
            kind: 'say',
            ask: 'Tell Zuzu what you see!',
            vi: 'Bạn nhìn thấy gì trên trời?',
            say: 'I see the stars!',
            keys: ['see', 'stars'],
            must: ['stars'],
            alts: { stars: ['star', 'start', 'stairs', 'starts', 'store'] },
            options: ['I see the stars!', 'I see the cars!', 'I see the cats!'],
            praise: 'So many stars! Now choose a way.'
          },
          ways: [
            { to: 'planet', name: 'Ring Planet', vi: 'Hành Tinh Vòng Nhẫn' },
            { to: 'comet', name: 'Comet Ride', vi: 'Cưỡi Sao Chổi' }
          ]
        },
        planet: {
          stage: 3,
          icon: '🪐',
          name: 'Ring Planet',
          lines: [
            { t: 'The {planet} has big orange {rings|ring}.' },
            { t: 'A little green {alien} pops out and waves.' },
            { who: 'Alien', t: 'Beep beep! Nice to meet you!' }
          ],
          words: ['planet', 'ring', 'alien'],
          quest: {
            kind: 'say',
            ask: 'Greet the alien!',
            vi: 'Chào bạn người ngoài hành tinh nào!',
            say: 'Nice to meet you!',
            keys: ['nice', 'meet'],
            alts: { nice: ['mice', 'ice', 'knife', 'rice'], meet: ['meat', 'me', 'mitt', 'neat', 'meets'] },
            options: ['Nice to meet you!', 'See you later!', 'Good night!'],
            praise: 'The alien gives you a high five!'
          },
          next: 'moonland'
        },
        comet: {
          stage: 3,
          icon: '☄️',
          name: 'Comet Ride',
          lines: [
            { t: 'A {comet} flies by with a long bright {tail}.' },
            { t: 'Zuzu jumps on. Whoosh! It is so {fast}!' },
            { who: 'Comet', t: 'Hold on tight! Am I fast or slow?' }
          ],
          words: ['comet', 'tail', 'fast'],
          quest: {
            kind: 'answer',
            ask: 'Answer the comet!',
            vi: 'Sao chổi bay nhanh hay chậm?',
            question: 'Am I fast or slow?',
            model: 'You are fast!',
            keys: ['fast'],
            alts: { fast: ['first', 'vast', 'past', 'faster', 'fats', 'fat'] },
            options: ['⚡ Fast', '🐌 Slow', '😴 Sleepy'],
            praise: 'Yes! The comet is super fast.'
          },
          next: 'moonland'
        },
        moonland: {
          stage: 4,
          lines: [
            { t: 'Zuzu {lands|land} softly on the moon.' },
            { who: 'Moon', t: 'I was so {lonely}. Will you be my friend?' },
            { t: 'Zuzu gives the moon a great big {hug}.' }
          ],
          words: ['land', 'lonely', 'hug'],
          quest: {
            kind: 'say',
            ask: 'Answer the moon!',
            vi: 'Trả lời Mặt Trăng: mình là bạn nhé!',
            say: 'Yes! We are friends!',
            keys: ['yes', 'friends'],
            alts: { friends: ['friend', 'france', 'fence', 'frens', 'friendly'] },
            options: ['Yes! We are friends!', 'No! Go away!', 'Maybe tomorrow!'],
            praise: 'The moon is not lonely now.'
          },
          end: true
        }
      }
    }
  ];

  SM.storyById = function (id) {
    for (var i = 0; i < SM.STORIES.length; i += 1) {
      if (SM.STORIES[i].id === id) return SM.STORIES[i];
    }
    return null;
  };

  SM.wordsOf = function (story) {
    var list = [];
    Object.keys(story.scenes).forEach(function (sceneId) {
      story.scenes[sceneId].words.forEach(function (word) {
        if (list.indexOf(word) < 0) list.push(word);
      });
    });
    return list;
  };
})();
