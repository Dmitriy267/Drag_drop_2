import { useState } from 'react';
import './App.css';

function App() {
    const initialState = [
        {
            id: 1,
            title: 'Сделать',
            items: [
                { id: 1, title: 'Сходить на рынок' },
                { id: 2, title: 'Выкинуть мусор' },
                { id: 3, title: 'Помыть посуду' },
                { id: 4, title: 'Приготовить еду' },
            ],
        },
        {
            id: 2,
            title: 'Проверить',
            items: [
                { id: 4, title: 'Домашнее задание' },
                { id: 5, title: 'Расписание занятий' },
                { id: 6, title: 'График работы' },
            ],
        },
        {
            id: 3,
            title: 'Сделано',
            items: [
                { id: 7, title: 'Занятие по английскому' },
                { id: 8, title: 'Обучение по react' },
            ],
        },
    ];
    const [boards, setBoards] = useState(initialState);
    const [currentBoard, setCurrentBoard] = useState(null);
    const [currentItem, setCurrentItem] = useState(null);
    function dragStart(board, item) {
        setCurrentBoard(board);
        setCurrentItem(item);
    }

    function dragOver(e) {
        e.preventDefault();
        if (e.target.className === 'item') {
            e.target.style.boxShadow = '0 2px 1px gray';
        }
    }
    function dropHandler(e, board, item) {
        e.preventDefault();
        const currentIndex = currentBoard.items.indexOf(currentItem);
        currentBoard.items.splice(currentIndex, 1);
        const dropIndex = board.items.indexOf(item);
        board.items.splice(dropIndex + 1, 0, currentItem);
        setBoards(
            boards.map((b) => {
                if (b.id === board.id) {
                    return board;
                }
                if (b.id === currentBoard.id) {
                    return currentBoard;
                }
                return b;
            })
        );
    }
    function dragEnd(e) {
        e.target.style.boxShadow = 'none';
    }
    function dragLeave(e) {
        e.target.style.boxShadow = 'none';
    }
    return (
        <>
            <div className="app">
                {boards.map((board) => (
                    <div className="board" key={board.id}>
                        <div className="board__title">{board.title}</div>
                        {board.items.map((item, index) => (
                            <div
                                className="item"
                                key={index}
                                draggable={true}
                                onDragStart={() => dragStart(board, item)}
                                onDragEnd={(e) => dragEnd(e)}
                                onDragLeave={(e) => dragLeave(e)}
                                onDragOver={(e) => dragOver(e)}
                                onDrop={(e) => dropHandler(e, board, item)}
                            >
                                {item.title}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </>
    );
}

export default App;
