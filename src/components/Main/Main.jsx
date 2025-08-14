import React, { useContext } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

function formatResponse(text) {
    const parts = text.split("**");
    return parts.map((part, i) => {
        if (i % 2 === 1) {
            return <strong key={i}>{part}</strong>;
        }
        return part.split("\n").map((line, j) => (
            <React.Fragment key={`${i}-${j}`}>
                {line}
                <br />
            </React.Fragment>
        ));
    });
}

const Main = () => {
    const {
        onSent,
        recentPrompt,
        showResult,
        loading,
        displayedResult,
        resultData,
        setInput,
        input
    } = useContext(Context);

    return (
        <div className='main'>
            <div className="nav">
                <p>Gemini</p>
                <img src={assets.user_icon} alt="User" />
            </div>

            <div className="main-container">

                {!showResult
                ?<>
                    <div className="greet">
                    <p><span>Hello, Saksham.</span></p>
                    <p>How can I help you today?</p>
                </div>

                <div className="cards">
                    <div className="card">
                        <p>Suggest some beautiful places to see on an upcoming road trip </p>
                        <img src={assets.compass_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>Briefly summarize this concept : urban planning </p>
                        <img src={assets.bulb_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>Brainstorm team bonding activities for our work retreat </p>
                        <img src={assets.message_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>Improve the readability of the following code </p>
                        <img src={assets.code_icon} alt="" />
                    </div>
                </div>
                </>
                : <div className='result'>
                        <div className="result-title">
                            <img src={assets.user_icon} alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className="result-data">
                            <img src={assets.gemini_icon} alt="" />
                            {loading?
                            <div className='loader'>
                                <hr />
                                <hr />
                                <hr />
                            </div>
                            :
                            <p>{formatResponse(displayedResult)}</p>
                            }
                        </div>
                </div>
                }

                

                <div className="main-bottom">
                    <div className="search-box">
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            onKeyDown={(e) => e.key === "Enter" && onSent()}
                            type="text"
                            placeholder='Enter a prompt here'
                        />
                        <div>
                            <img src={assets.gallery_icon} alt="" />
                            <img src={assets.mic_icon} alt="" />
                            <img
                                onClick={onSent}
                                src={assets.send_icon}
                                alt="Send"
                                style={{ opacity: loading ? 0.5 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                            />
                        </div>
                    </div>
                    {loading && <p className="bottom-info">Thinking...</p>}
                    <p className="bottom-info">
                        Gemini may display inaccurate info, including about people, so double check its responses. Your privacy is important to us.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Main;
