import React from 'react';

interface BadgeListProps {
    badges: string;
}

const BadgeList: React.FC<BadgeListProps> = ({ badges }) => {
    const badgeArray = badges.split(',').map(badge => badge.trim()).filter(Boolean);

    return (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {badgeArray.map((badge, idx) => (
                <span
                    key={idx}
                    style={{
                        background: '#eee',
                        borderRadius: '12px',
                        padding: '4px 12px',
                        fontSize: '14px',
                        color: '#FFF',
                        backgroundColor: '#f2b949',
                    }}
                >
                    {badge}
                </span>
            ))}
        </div>
    );
};

export default BadgeList;