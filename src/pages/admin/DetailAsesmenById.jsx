import DetailHasilAsesmenCard from '@/components/admin/DetailHasilAsesmenCard'
import React from 'react'
import {ChevronLeft} from 'lucide-react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

const DetailHasilAsesmenById = () => {
  const navigate = useNavigate()
  
  const {id} = useParams()
const location = useLocation()

const data = location?.state.data
  // console.log('id hasil asesmen nya', id);
  // console.log(data);
  

  return (
    <>
      <div className="space-y-2">
        <button className="flex justify-start items-center gap-1 pb-5" onClick={()=> navigate('/admin/hasilasesmen') }>
          <ChevronLeft />
          <span>Data hasil asesmen</span>
        </button>
        {/* data card */}
        <DetailHasilAsesmenCard data = {data}/>
      </div>
    </>
  )
}

export default DetailHasilAsesmenById
