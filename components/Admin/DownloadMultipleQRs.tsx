import { Row, Table } from '@tanstack/react-table'
import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  PDFDownloadLink,
  Font
} from '@react-pdf/renderer'
import { IQRCodesData } from '../../types/qr-codes'
import { cn } from '../../utils/cn'

Font.register({
  family: 'Roboto',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/roboto/v20/KFOmCnqEu92Fr1Mu4mxP.ttf' },
    {
      src: 'https://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmEU9fBBc9.ttf',
      fontWeight: 900
    },
    {
      src: 'https://fonts.gstatic.com/s/roboto/v20/KFOlCnqEu92Fr1MmEU9fBBc9.ttf',
      fontWeight: 300
    }
  ]
})

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    fontFamily: 'Roboto'
  },
  cards: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  singleCard: {
    border: '0.5px dotted black',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '10px'
  },
  qrCode: {
    width: '98px',
    height: '87px'
  },
  text: {
    marginTop: '2px',
    fontSize: '7px',
    textAlign: 'center'
  }
})

const DownloadMultipleQRs = ({ table }: { table: Table<IQRCodesData> }) => {
  const generateMultipleQRsPdf = (selectedRows: Row<IQRCodesData>[]) => {
    const getImageSrc = (singleBoardURL: string) => {
      return `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
        singleBoardURL
      )}&size=98x87`
    }

    return (
      <Document>
        <Page size='A4' style={styles.page}>
          <View style={styles.cards}>
            {selectedRows.map((row) => (
              <View key={row.original.id} style={styles.singleCard}>
                <Image
                  src={getImageSrc(row.original.link)}
                  style={styles.qrCode}
                />
                <Text style={styles.text}>{row.original.id}</Text>
              </View>
            ))}
          </View>
        </Page>
      </Document>
    )
  }

  const handleDownloadMultipleQRsPDF = () => {
    const selectedRows = table.getSelectedRowModel().flatRows
    const pdfBlob = generateMultipleQRsPdf(selectedRows)
    const pdfName = `${selectedRows.length} QRs.pdf`
    return { document: pdfBlob, fileName: pdfName }
  }

  return (
    <PDFDownloadLink
      className={cn(
        'pointer-events-none ',
        `${
          (table.getIsSomeRowsSelected() || table.getIsAllRowsSelected()) &&
          'pointer-events-auto'
        }`
      )}
      {...handleDownloadMultipleQRsPDF()}
    >
      {({ loading }) => (
        <button
          className={cn(
            'block min-h-7 rounded ',
            `${
              (table.getIsSomeRowsSelected() || table.getIsAllRowsSelected()) &&
              'bg-primary-800 text-white px-1'
            }`
          )}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Download'}
        </button>
      )}
    </PDFDownloadLink>
  )
}
export default DownloadMultipleQRs
