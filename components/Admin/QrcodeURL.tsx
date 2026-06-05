import React from 'react'
import QRCode from 'react-qr-code'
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
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import UIButton from '../ui/Button'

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
    paddingTop: 20,
    fontFamily: 'Roboto'
  },
  card: {
    width: '100%',
    padding: 20,
    backgroundColor: '#f2f2f2'
  },
  cardAlign: {
    textAlign: 'center',
    margin: 'auto'
  },
  qrCode: {
    width: 150,
    height: 150
  },
  header: { fontSize: 14, marginBoardtom: 20, textAlign: 'center' },
  footerSection: {
    borderTop: '1px solid black',
    width: '100%',
    margin: 'auto',
    marginTop: '20px',
    paddingTop: '5px',
    textAlign: 'center'
  },
  footer: {
    fontSize: 10,
    color: '#212121',
    width: '100%',
    margin: 'auto'
  }
})

interface IQrCodeURL {
  qrCodeBoardURL: string
  qrCodeId: string
  qrCodeSrNo: string | number
  closeQR: () => void
}

const QrCodeURL: React.FC<IQrCodeURL> = ({
  qrCodeBoardURL,
  qrCodeId,
  qrCodeSrNo,
  closeQR
}) => {
  const generatePdf = () => {
    const qrCodeImage = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
      qrCodeBoardURL
    )}&size=150x150`

    return (
      <Document>
        <Page size='A6' style={styles.page}>
          <Text style={styles.header}>QR Code</Text>
          <View style={styles.card}>
            <View style={styles.cardAlign}>
              <Image src={qrCodeImage} style={styles.qrCode} />
            </View>
            <View style={styles.footerSection}>
              <Text style={styles.footer}>
                Scan this QR code to open the board.
              </Text>
            </View>
          </View>
        </Page>
      </Document>
    )
  }

  const handleDownloadPDF = () => {
    const pdfBlob = generatePdf()
    const pdfName = `${qrCodeSrNo}.${qrCodeId}.pdf`
    return { document: pdfBlob, fileName: pdfName }
  }

  return (
    <div className='text-center'>
      <div className='mb-4 flex flex-col '>
        <span className='ml-5 flex justify-end'>
          <PDFDownloadLink {...handleDownloadPDF()}>
            {({ loading }) => (
              <button
                type='button'
                className='flex w-10 justify-center rounded-md bg-primary-700 p-1 '
                disabled={loading}
              >
                {loading ? (
                  '...'
                ) : (
                  <ArrowDownTrayIcon className='h-6 w-6' color='white' />
                )}
              </button>
            )}
          </PDFDownloadLink>
        </span>{' '}
      </div>
      <div
        className='mx-auto mb-3 flex items-center justify-center border-4 border-solid border-white'
        style={{ width: '250px', height: '250px' }}
      >
        <QRCode
          value={qrCodeBoardURL}
          size={240}
          bgColor='#ffffff'
          fgColor='#000000'
        />
      </div>

      <div className='mt-2 text-lg flex flex-col break-all'>
        <p className='text-xl font-bold text-white'>
          {qrCodeSrNo}. QR Code ID : {qrCodeId}
        </p>
        <a
          href={qrCodeBoardURL}
          target='_blank'
          className='text-xl font-normal text-white mt-2'
          rel='noreferrer'
        >
          QR Code URL : {qrCodeBoardURL}
        </a>
        <UIButton
          onClick={() => closeQR()}
          className='mt-4 ml-auto text-primary-800 bg-white'
        >
          Close
        </UIButton>
      </div>
    </div>
  )
}

export default QrCodeURL
