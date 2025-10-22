import React, { useState } from 'react';
import { CopyIcon } from './icons';

interface PersonalAccountProps {
    onBack: () => void;
}

const PersonalAccount: React.FC<PersonalAccountProps> = ({ onBack }) => {
    const referralCode = 'GAMESONY-A4B8C';
    const [copyStatus, setCopyStatus] = useState('Копировать');

    const handleCopy = () => {
        navigator.clipboard.writeText(referralCode).then(() => {
            setCopyStatus('Скопировано!');
            setTimeout(() => setCopyStatus('Копировать'), 2000);
        });
    };

    return (
        <div className="animate-fade-in-up max-w-4xl mx-auto">
            <div className="flex items-center mb-8">
                 <button onClick={onBack} className="text-blue-400 hover:text-blue-300 transition-colors mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                 </button>
                 <h1 className="text-4xl font-bold text-white">Личный кабинет</h1>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-blue-400 mb-6 border-b border-slate-700 pb-4">Реферальная программа</h2>
                
                <p className="text-slate-300 mb-4">
                    Пригласите друга и получите бонус 500 ₽ на следующую покупку! Ваш друг также получит скидку 10% на свой первый заказ.
                </p>

                <div className="mb-6">
                    <label className="block text-sm font-semibold text-slate-400 mb-2">Ваш реферальный код:</label>
                    <div className="flex items-center gap-4">
                        <input 
                            type="text" 
                            readOnly 
                            value={referralCode} 
                            className="w-full sm:w-auto flex-grow bg-slate-900 border border-slate-700 rounded-lg py-2 px-4 text-lg font-mono tracking-widest focus:outline-none"
                        />
                        <button 
                            onClick={handleCopy}
                            className={`flex items-center gap-2 px-4 py-2 font-semibold rounded-lg transition-all duration-300 ${
                                copyStatus === 'Скопировано!' 
                                ? 'bg-green-600 text-white' 
                                : 'bg-blue-600 hover:bg-blue-500 text-white'
                            }`}
                        >
                            <CopyIcon className="w-5 h-5" />
                            {copyStatus}
                        </button>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold text-white mb-4">Ваша статистика</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-slate-700/50 p-4 rounded-lg">
                            <p className="text-sm text-slate-400">Друзей приглашено</p>
                            <p className="text-3xl font-black text-white">5</p>
                        </div>
                        <div className="bg-slate-700/50 p-4 rounded-lg">
                            <p className="text-sm text-slate-400">Бонусов заработано</p>
                            <p className="text-3xl font-black text-white">1,500 ₽</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalAccount;
