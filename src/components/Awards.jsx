import React, { useContext } from 'react'
import { AwardContext } from '../contexts/AwardContext'

const Awards = () => {
  
  const {awards} = useContext(AwardContext);

  return (
    <section className="resume-section" id="awards">
      <div className="resume-section-content">
        <h2 className="mb-5">Ödül &amp; Sertifikalar</h2>
        {
          awards.map(award => <div classname = "mb-0" key={award?.id}>{award?.title}{" - "}{award?.degree}{" - "}{award?.organisation}{" - "}{award?.description}{" - "}{award?.dateAt}

          </div>)
        }
      </div>
    </section>
  )
}

export default Awards