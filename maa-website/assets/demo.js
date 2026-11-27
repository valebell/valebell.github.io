function setupDemo(demo) {
    const words = [
        { thai: 'มา', pronunciation: 'māa', meaning: 'come' },
        { thai: 'ดี', pronunciation: 'dīi', meaning: 'good' },
        { thai: 'กา', pronunciation: 'gāa', meaning: 'crow' },
    ];
    const translations = {
        en: {
            meanings: { come: 'to come', good: 'good', crow: 'crow' },
            pronunciationTips: {
                come: 'long ah, mid tone',
                good: 'long ee, mid tone',
                crow: 'k as in skate, long ah, mid tone',
            },
            progress: (current, total) => `Word ${current} of ${total}`,
            actions: {
                skip: 'Skip word',
                next: 'Next word',
                restart: 'Play again',
            },
            prompts: {
                start: 'Tap the gold key ({key}). No Thai keyboard needed.',
                newWord: 'New word. Start with {key}',
                wrong: 'Try this key: {key}',
                nextLetter: 'Now type {key}',
                complete: 'Word complete. Ready for the next word?',
                finishedAll: 'Mini lesson complete! You typed three Thai words.',
                finished: 'You reached the end of the mini lesson.',
            },
        },
        fr: {
            meanings: { come: 'venir', good: 'bon', crow: 'corbeau' },
            pronunciationTips: {
                come: 'tenez le a sur un ton moyen',
                good: 'tenez le i sur un ton moyen',
                crow: 'k comme dans « ski », puis a long sur un ton moyen',
            },
            progress: (current, total) => `Mot ${current} sur ${total}`,
            actions: {
                skip: 'Passer ce mot',
                next: 'Mot suivant',
                restart: 'Rejouer',
            },
            prompts: {
                start: 'Touchez la touche dorée ({key}). Vous n’avez pas besoin d’un clavier thaï.',
                newWord: 'Nouveau mot. Commencez par la touche {key}.',
                wrong: 'Essayez la touche {key}.',
                nextLetter: 'Tapez maintenant {key}.',
                complete: 'Mot terminé. On passe au suivant ?',
                finishedAll: 'Mini-leçon terminée ! Vous avez tapé trois mots en thaï.',
                finished: 'Vous êtes à la fin de la mini-leçon.',
            },
        },
        de: {
            meanings: { come: 'kommen', good: 'gut', crow: 'Krähe' },
            pronunciationTips: {
                come: 'langes a, mittlerer Ton',
                good: 'langes i, mittlerer Ton',
                crow: 'k ohne Luftstoß, langes a, mittlerer Ton',
            },
            progress: (current, total) => `Wort ${current} von ${total}`,
            actions: {
                skip: 'Wort überspringen',
                next: 'Nächstes Wort',
                restart: 'Nochmal üben',
            },
            prompts: {
                start: 'Tippe auf die goldene Taste ({key}). Du brauchst keine Thai-Tastatur.',
                newWord: 'Ein neues Wort. Fang mit {key} an.',
                wrong: 'Versuch es mit der Taste {key}.',
                nextLetter: 'Gib jetzt {key} ein.',
                complete: 'Das Wort ist fertig. Bereit für das nächste?',
                finishedAll: 'Übung geschafft! Du hast drei Wörter auf Thai getippt.',
                finished: 'Du bist am Ende der Übung angekommen.',
            },
        },
        ja: {
            meanings: { come: '来る', good: 'よい', crow: 'カラス' },
            pronunciationTips: {
                come: '「マー」と中くらいの高さで平らに',
                good: '「ディー」と中くらいの高さで平らに',
                crow: '「カー」と息を強く出さず、中くらいの高さで平らに',
            },
            progress: (current, total) => `${total}語中${current}語目`,
            actions: {
                skip: 'この単語をスキップ',
                next: '次の単語',
                restart: 'もう一度',
            },
            prompts: {
                start: '金色のキー「{key}」を押してください。タイ語キーボードは不要です。',
                newWord: '新しい単語です。まず「{key}」を入力してください。',
                wrong: '「{key}」キーを押してください。',
                nextLetter: '次は「{key}」を入力してください。',
                complete: '入力できました。次の単語に進みましょう。',
                finishedAll: 'ミニレッスン完了！タイ語の単語を3つ入力できました。',
                finished: 'ミニレッスンの最後まで進みました。',
            },
        },
        ko: {
            meanings: { come: '오다', good: '좋다', crow: '까마귀' },
            pronunciationTips: {
                come: '‘마’의 모음을 중간 높이로 길게 유지해요.',
                good: '목을 울려 d를 내고 ‘이’를 중간 높이로 길게 유지해요.',
                crow: '숨을 세게 내뿜지 않는 k로 시작해 ‘아’를 중간 높이로 길게 유지해요.',
            },
            progress: (current, total) => `단어 ${current}/${total}`,
            actions: {
                skip: '이 단어 건너뛰기',
                next: '다음 단어',
                restart: '다시 하기',
            },
            prompts: {
                start: '금색 키({key})를 누르세요. 태국어 키보드 없이 연습할 수 있어요.',
                newWord: '새 단어예요. {key}부터 입력하세요.',
                wrong: '이 키를 눌러 보세요. {key}',
                nextLetter: '다음에 입력할 글자: {key}',
                complete: '단어를 완성했어요. 다음 단어로 넘어가 볼까요?',
                finishedAll: '미니 레슨을 마쳤어요! 태국어 단어 세 개를 입력했어요.',
                finished: '미니 레슨의 끝까지 왔어요.',
            },
        },
        'zh-Hant': {
            meanings: { come: '來', good: '好', crow: '烏鴉' },
            pronunciationTips: {
                come: 'ㄇ 接長 ㄚ，念泰語中平調',
                good: 'd 起音時聲帶振動，接長 ㄧ，念中平調',
                crow: '不送氣的 ㄍ 接長 ㄚ，念中平調',
            },
            progress: (current, total) => `第 ${current} 個單字，共 ${total} 個`,
            actions: {
                skip: '跳過這個單字',
                next: '下一個單字',
                restart: '再玩一次',
            },
            prompts: {
                start: '點一下金色按鍵（{key}）。不用切換成泰文鍵盤。',
                newWord: '試著打下一個單字。從 {key} 開始。',
                wrong: '試試這個按鍵：{key}',
                nextLetter: '接著輸入 {key}。',
                complete: '打完這個單字了。要繼續嗎？',
                finishedAll: '練習完成！你打出了三個泰文單字。',
                finished: '這次的打字練習已結束。',
            },
        },
        'zh-Hans': {
            meanings: { come: '来', good: '好', crow: '乌鸦' },
            pronunciationTips: {
                come: '像拼音 m 接长 a，音高保持在中间',
                good: '起音时声带振动，发浊 d，再接长 i，读中平调',
                crow: '像拼音 g 接长 a，起音不送气，读中平调',
            },
            progress: (current, total) => `第 ${current} 个单词，共 ${total} 个`,
            actions: {
                skip: '跳过这个单词',
                next: '下一个单词',
                restart: '再玩一次',
            },
            prompts: {
                start: '点按金色按键（{key}）。无需切换到泰文键盘。',
                newWord: '试打下一个单词。先输入 {key}。',
                wrong: '试试这个按键：{key}',
                nextLetter: '接着输入 {key}。',
                complete: '这个单词打完了。继续下一个吗？',
                finishedAll: '练习完成！你打出了三个泰文单词。',
                finished: '本次练习已结束。',
            },
        },
    };
    const word = demo.querySelector('[data-demo-word]');
    const reading = demo.querySelector('[data-demo-reading]');
    const meaning = demo.querySelector('[data-demo-meaning]');
    const slots = demo.querySelector('[data-demo-slots]');
    const status = demo.querySelector('[data-demo-status]');
    const progress = demo.querySelector('[data-demo-progress]');
    const next = demo.querySelector('[data-demo-next]');
    const launch = demo.querySelector('[data-demo-launch]');
    const board = demo.querySelector('[data-demo-board]');
    const keys = new Map(Array.from(board.querySelectorAll('[data-demo-key]'), (key) => [key.value, key]));

    let wordIndex = 0;
    let letterIndex = 0;
    let typedWords = 0;
    let roundFinished = false;
    let letters = [];
    let prompt = 'start';
    let mistakenKey;
    let mistakeTimer;

    function visibleLetter(letter) {
        return letter === 'ี' ? '◌ี' : letter;
    }

    function copy() {
        const language = document.documentElement.lang;
        return Object.hasOwn(translations, language) ? translations[language] : translations.en;
    }

    function isLastWord() {
        return wordIndex === words.length - 1;
    }

    function renderLabels() {
        const text = copy();
        const current = words[wordIndex];
        const tip = text.pronunciationTips?.[current.meaning];
        reading.textContent = tip ? `${current.pronunciation} (${tip})` : current.pronunciation;
        meaning.textContent = text.meanings[current.meaning];
        progress.textContent = text.progress(wordIndex + 1, words.length);
        const wordAction = letterIndex === letters.length ? 'next' : 'skip';
        next.textContent = text.actions[roundFinished ? 'restart' : wordAction];
    }

    function announce(message = prompt) {
        prompt = message;
        const [before, after] = copy().prompts[prompt].split('{key}');
        status.textContent = before;
        if (after !== undefined) {
            const thai = document.createElement('span');
            thai.lang = 'th';
            thai.textContent = visibleLetter(letters[letterIndex]);
            status.append(thai, after);
        }
    }

    function clearMistake() {
        clearTimeout(mistakeTimer);
        mistakenKey?.classList.remove('is-wrong');
        demo.classList.remove('is-wrong');
    }

    function showWord(animate = false) {
        const current = words[wordIndex];
        letters = Array.from(current.thai);
        letterIndex = 0;
        clearMistake();
        demo.classList.remove('is-complete', 'is-finished');
        launch.hidden = true;
        word.classList.remove('is-new');
        word.textContent = current.thai;
        if (animate) {
            void word.offsetWidth;
            word.classList.add('is-new');
        }
        renderLabels();

        slots.replaceChildren(...letters.map(() => {
            const slot = document.createElement('span');
            slot.className = 'demo-slot';
            slot.lang = 'th';
            slot.setAttribute('aria-hidden', 'true');
            return slot;
        }));
        keys.forEach((key, letter) => {
            key.disabled = false;
            key.classList.remove('is-used');
            key.classList.toggle('is-target', letter === letters[0]);
        });
        announce(animate ? 'newWord' : 'start');
    }

    function showCompletion(message, keyboard) {
        keys.forEach((key) => {
            key.disabled = true;
            key.classList.remove('is-target');
        });
        renderLabels();
        announce(message);
        next.focus({ preventScroll: !keyboard });
    }

    function finishDemo(keyboard) {
        clearMistake();
        roundFinished = true;
        demo.classList.add('is-finished');
        launch.hidden = false;
        showCompletion(typedWords === words.length ? 'finishedAll' : 'finished', keyboard);
    }

    function typeKey(key, keyboard) {
        if (roundFinished || letterIndex === letters.length) return;

        clearMistake();
        const expected = letters[letterIndex];
        if (key.value !== expected) {
            mistakenKey = key;
            // Restart the CSS animation when the same key is tapped twice.
            void demo.offsetWidth;
            demo.classList.add('is-wrong');
            key.classList.add('is-wrong');
            mistakeTimer = setTimeout(clearMistake, 450);
            announce('wrong');
            return;
        }

        const slot = slots.children[letterIndex];
        slot.textContent = visibleLetter(expected);
        slot.classList.add('is-filled');
        key.classList.remove('is-target');
        key.classList.add('is-used');
        letterIndex += 1;

        if (letterIndex < letters.length) {
            const nextKey = keys.get(letters[letterIndex]);
            nextKey.classList.add('is-target');
            announce('nextLetter');
            if (keyboard) nextKey.focus();
            return;
        }

        demo.classList.add('is-complete');
        typedWords += 1;
        if (isLastWord()) finishDemo(keyboard);
        else showCompletion('complete', keyboard);
    }

    keys.forEach((key) => {
        key.addEventListener('click', (event) => typeKey(key, event.detail === 0));
    });
    next.disabled = false;
    next.hidden = false;
    next.addEventListener('click', (event) => {
        const keyboard = event.detail === 0;
        if (roundFinished) {
            roundFinished = false;
            typedWords = 0;
            wordIndex = 0;
        } else if (isLastWord()) {
            finishDemo(keyboard);
            return;
        } else {
            wordIndex += 1;
        }
        showWord(true);
        keys.get(letters[0]).focus({ preventScroll: !keyboard });
    });
    demo.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.isComposing) return;
        if (event.target.isContentEditable || event.target.closest('input, textarea, select')) return;

        const key = keys.get(event.key);
        if (!key || key.disabled) return;

        event.preventDefault();
        typeKey(key, true);
    });

    showWord();
    document.addEventListener('maa:languagechange', () => {
        renderLabels();
        announce();
    });
}

const demo = document.querySelector('#demo');
if (demo) setupDemo(demo);
