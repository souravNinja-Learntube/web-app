import React, { useEffect, useState } from 'react'
import Spinner from '../../../../components/Spinner';
import { Document, Page,pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
const CvLoader = ({url}) => {
    pdfjs.GlobalWorkerOptions.workerSrc = 
    `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

    const [isLoading, setIsLoading] = useState(true);
    const handleLoadStart =() =>{
      console.log('start')
      setIsLoading(true);
    }
    const handleLoadSuccess = () => {
      setIsLoading(false);
      // console.log('success')
    };
  
    const handleLoadError = (error) => {
      console.error('Error loading PDF:', error);
      setIsLoading(true)
    };
  
    useEffect(()=>{
      return ()=>{
        // setIsLoading(true);
      }
    },[])



  return (
    <div className='mt-2   md:h-auto rounded-lg'>
            {isLoading && <Spinner/>}
              <Document file={url} noData={true}            
              onLoadError={handleLoadError} onLoadStart={handleLoadStart} loading={<div>Loading..</div>}>
                <Page
                  pageNumber={1} 
                  renderTextLayer={false}
                  onRenderSuccess={handleLoadSuccess}
                  width={window.innerWidth< 780 && 350}
                />
              </Document>
          </div> 
  )
}

export default CvLoader;
