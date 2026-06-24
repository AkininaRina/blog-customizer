import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import {
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

export const ArticleParamsForm = () => {
	const [isOpen, setIsOpen] = useState(false);
	const formRef = useRef<HTMLFormElement>(null);

	const handleArrowButtonClick = () => {
		setIsOpen(!isOpen);
	};

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const handleOutsideClick = (event: MouseEvent) => {
			if (formRef.current && !formRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleOutsideClick);

		return () => {
			document.removeEventListener('mousedown', handleOutsideClick);
		};
	}, [isOpen]);

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={handleArrowButtonClick} />
			<aside
				className={clsx(styles.container, isOpen && styles.container_open)}>
				<form className={styles.form} ref={formRef}>
					<Select
						title='Шрифт'
						selected={defaultArticleState.fontFamilyOption}
						options={fontFamilyOptions}
					/>

					<RadioGroup
						title='Размер шрифта'
						name='font-size'
						selected={defaultArticleState.fontSizeOption}
						options={fontSizeOptions}
					/>

					<Select
						title='Цвет шрифта'
						selected={defaultArticleState.fontColor}
						options={fontColors}
					/>

					<Separator />

					<Select
						title='Цвет фона'
						selected={defaultArticleState.backgroundColor}
						options={backgroundColors}
					/>

					<Select
						title='Ширина контента'
						selected={defaultArticleState.contentWidth}
						options={contentWidthArr}
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
