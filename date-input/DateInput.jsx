import { useEffect, useState } from 'react';
import { FaCaretDown, FaCaretUp } from 'react-icons/fa';
import PersianDate from 'tanbal-persian-date';
import './date-input.scss';

const DateInput = ({
    value = PersianDate.today(),
    readOnly = false,
    nextDaysLimit = false,
    nextDaysLimitCallback = () => {},
    format = date => date.toString(),
    onChange = () => {},
    backgroundColor = '#Fff',
    buttonBackgroundColor = '#ddd',
    buttonSize = 15,
    buttonWidth = '25px',
    border = '1px solid #aaa',
    width = 'fit-content',
    height = '30px',
    style,
    ...props
}) => {
    const goToNextDay = () => {
        if (readOnly) return;
        if (nextDaysLimit && value.isToday()) {
            nextDaysLimitCallback();
            return;
        }
        onChange(value.nextDay());
    }

    const goToPreviousDay = () => {
        if (readOnly) return;
        onChange(value.previousDay());
    }

    const onkeyDown = (e) => {
        e.preventDefault();

        switch (e.key) {
            case 'ArrowUp':
                goToNextDay();
                break;
            case 'ArrowDown':
                goToPreviousDay(); 
                break;
            default:
                break;
        }
    }

    return (
        <div
            className="date-input"
            style={{
                border: border,
                width: width,
                height: height,
            }}
        >
            <input
                type="text"
                name='date-input'
                value={format(currentDate)}
                readOnly={true}
                onKeyDown={onkeyDown}
                style={{
                    backgroundColor: backgroundColor,
                    ...style,
                }}
                { ...props }
            />
            { !readOnly &&
            <div
                className='date-input-buttons'
                style={{ width: buttonWidth }}
            >
                    <button
                        type="button"
                        onClick={goToNextDay}
                        disabled={nextDaysLimit && currentDate.isToday()}
                        style={{
                            backgroundColor: buttonBackgroundColor,
                            width: buttonWidth,
                        }}
                    >
                        <FaCaretUp size={buttonSize} />
                    </button>
                    <button
                        type="button"
                        onClick={goToPreviousDay}
                        style={{
                            backgroundColor: buttonBackgroundColor,
                            width: buttonWidth,
                        }}
                    >
                        <FaCaretDown size={buttonSize} />
                    </button>
                </div>
            }
        </div>
    );
}

export default DateInput;
