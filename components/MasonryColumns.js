// styles
import styles from './MasonryColumns.module.scss'

// components
import Column from './Column'
import { Grid, Stack } from '@/lib/mui'

// `textOnMobile`: the first column of the right-hand stack is text (Blank
// Canvas artist bio). On mobile it then keeps its full height, padding
// included, instead of being squeezed by the image below it.
const MasonryColumns = ({ content, textOnMobile = false }) => {
	return (
		<Grid container spacing={0}>
			<Grid size={{ xs: 12, sm: 6 }} height={'680px'}>
				<Column id={content[0].sys.id} columns={2} height='100%' />
			</Grid>
			<Grid size={{ xs: 12, sm: 6 }}>
				<Stack
					sx={{ width: '100%' }}
					height={'680px'}
					className={textOnMobile ? styles.textStack : ''}
				>
					<Column
						id={content[1].sys.id}
						columns={2}
						height='100%'
						className={textOnMobile ? styles.fitText : ''}
					/>
					<Column
						id={content[2].sys.id}
						columns={2}
						height='100%'
						className={textOnMobile ? styles.textStackMedia : ''}
					/>
				</Stack>
			</Grid>
		</Grid>
	)
}

export default MasonryColumns
