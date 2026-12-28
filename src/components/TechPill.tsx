import React from 'react'

interface TechPillProps {
    label?: string;
    getActionFn?: () => void;
    active?: string;
}

const TechPill: React.FC<TechPillProps> = ({ active, label, getActionFn }) => {
    return (
        <p className={`tech_pill ${active === label ? 'bg-gray-400 text-gray-100' : ''}`} onClick={getActionFn}>{label}</p>)
}

export default TechPill