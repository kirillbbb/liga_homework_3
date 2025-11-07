function hw3() {
    console.log('1. Задача');

    console.log("В Node.Js не работает, он не видит DOM");
    queueMicrotask(() => {
        console.log('1.1 микрозадача');
    });
    document.body.style.background = 'gray';
    requestAnimationFrame(() => {
        console.log('1.2 Рендер задача (bg gray)');
    });


    setTimeout(() => {
        console.log('2. Задача');
        Promise.resolve().then(() => console.log('2. микрозадача 1'));
        Promise.resolve().then(() => console.log('2. микрозадача 2'));

    }, 0);

    setTimeout(() => {
        console.log('3. Задача');

        queueMicrotask(() => {
            console.log('3.1 микрозадача');
        });

        const div = document.createElement('div');
        div.textContent = 'элемент';
        document.body.appendChild(div);
        requestAnimationFrame(() => {
            console.log('3.2 Рендер задача (div added)');
        });
    }, 0);
}

hw3();