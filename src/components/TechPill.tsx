import React from 'react'

interface TechPillProps {
    label?: string;
    getActionFn?: () => void;
    active?: boolean;
}

const TechPill: React.FC<TechPillProps> = ({ label, getActionFn }) => {
    return (
        <p className='tech_pill' onClick={getActionFn}>{label}</p>)
}

export default TechPill