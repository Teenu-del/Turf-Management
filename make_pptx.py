import os
import zipfile
import xml.etree.ElementTree as ET

# Create a valid PPTX file structure using built-in Python modules (no pip needed)
pptx_filename = r'c:\Users\ELCOT\Desktop\Turf management\TurfArena_Presentation.pptx'

# XML contents for a minimal valid PPTX file
content_types_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/slides/slide2.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/slides/slide3.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/slides/slide4.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/slides/slide5.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
</Types>'''

rels_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>'''

presentation_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldMasterIdLst>
    <p:sldMasterId id="2147483648" r:id="rId1"/>
  </p:sldMasterIdLst>
  <p:sldIdLst>
    <p:sldId id="256" r:id="rId2"/>
    <p:sldId id="257" r:id="rId3"/>
    <p:sldId id="258" r:id="rId4"/>
    <p:sldId id="259" r:id="rId5"/>
    <p:sldId id="260" r:id="rId6"/>
  </p:sldIdLst>
  <p:sldSz cx="9144000" cy="6858000" type="screen4x3"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>'''

presentation_rels_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide2.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide3.xml"/>
  <Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide4.xml"/>
  <Relationship Id="rId6" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide5.xml"/>
</Relationships>'''

slide_master_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="0F172A"/></a:solidFill></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:grpSpPr/></p:nvGrpSpPr>
    </p:spTree>
  </p:cSld>
  <p:sldLayoutIdLst>
    <p:sldLayoutId id="2147483649" r:id="rId1"/>
  </p:sldLayoutIdLst>
</p:sldMaster>'''

master_rels_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
</Relationships>'''

slide_layout_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:grpSpPr/></p:nvGrpSpPr>
    </p:spTree>
  </p:cSld>
</p:sldLayout>'''

layout_rels_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>'''

def make_slide_xml(title, bullets):
  paragraphs = ""
  for b in bullets:
    paragraphs += f'''
        <a:p>
          <a:pPr lvl="0"/>
          <a:r>
            <a:rPr lang="en-US" sz="1600" bold="0">
              <a:solidFill><a:srgbClr val="F1F5F9"/></a:solidFill>
            </a:rPr>
            <a:t>•  {b}</a:t>
          </a:r>
        </a:p>'''
        
  return f'''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="0F172A"/></a:solidFill></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:grpSpPr/></p:nvGrpSpPr>
      <!-- Title -->
      <p:sp>
        <p:nvSpPr>
          <p:cNvPr id="2" name="Title"/>
          <p:cNvSpPr/>
          <p:nvPr/>
        </p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="457200" y="457200"/><a:ext cx="8229600" cy="914400"/></a:xfrm>
        </p:spPr>
        <p:txBody>
          <a:bodyPr/>
          <a:p>
            <a:r>
              <a:rPr lang="en-US" sz="3200" bold="1">
                <a:solidFill><a:srgbClr val="10B981"/></a:solidFill>
              </a:rPr>
              <a:t>{title}</a:t>
            </a:r>
          </a:p>
        </p:txBody>
      </p:sp>
      <!-- Bullets -->
      <p:sp>
        <p:nvSpPr>
          <p:cNvPr id="3" name="Content"/>
          <p:cNvSpPr/>
          <p:nvPr/>
        </p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="457200" y="1524000"/><a:ext cx="8229600" cy="4876800"/></a:xfrm>
        </p:spPr>
        <p:txBody>
          <a:bodyPr/>
          {paragraphs}
        </p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
</p:sld>'''

slide1_xml = make_slide_xml("What is TurfArena?", [
  "All-in-One Turf System: Manages ground slot bookings, player registration, match scorecards, and revenue.",
  "WhatsApp Chat Interface: Players and turf owners book grounds directly in WhatsApp chat without downloading extra apps.",
  "Multi-Sport Support: Built specifically for Cricket and Football matches."
])

slide2_xml = make_slide_xml("Common Problems Solved", [
  "Endless Calls & Messages: Turf owners waste hours answering repeated calls. TurfArena automates replies 24/7.",
  "Unbalanced Matches: Friends pick teams randomly resulting in 10-0 blowouts. TurfArena splits players 50/50.",
  "Payment Friction: Organizers struggle to collect rent from 10-14 players. TurfArena tracks PAID vs PENDING.",
  "Fake Skill Ratings: Players self-declare skill levels. TurfArena pulls real stats from CricHeroes & FootyStats."
])

slide3_xml = make_slide_xml("Main Features & Output", [
  "WhatsApp Chatbot Engine: Type 'HI' to view open slots, book grounds, and get instant booking confirmations.",
  "Verified Player Stats Sync: Official batting average, bowling economy, goals scored, and pass accuracy.",
  "50/50 Smart Team Balancer: Automatically balances player positions and ratings into Team A and Team B.",
  "Auto Cost Split & Payment Badges: Divides ground rent per player with green PAID and red PENDING badges."
])

slide4_xml = make_slide_xml("Turf Owner & Player Benefits", [
  "Turf Owners & Managers: Zero missed bookings during peak hours, automated slot availability updates, and income analytics.",
  "Players & Team Captains: Book in 10 seconds via WhatsApp, enjoy fair competitive matches every time, and track share payments easily."
])

slide5_xml = make_slide_xml("Future Expansion Roadmap", [
  "UPI Payment Webhooks: Auto-verify payments instantly via UPI payment QR code scanning.",
  "AI Video Highlights: Automatically clip goal and wicket video highlights from turf cameras.",
  "Multi-Turf Portal: Scaling platform support to hundreds of sports turfs across multiple cities."
])

slide_rels = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
</Relationships>'''

with zipfile.ZipFile(pptx_filename, 'w', zipfile.ZIP_DEFLATED) as z:
  z.writestr('[Content_Types].xml', content_types_xml)
  z.writestr('_rels/.rels', rels_xml)
  z.writestr('ppt/presentation.xml', presentation_xml)
  z.writestr('ppt/_rels/presentation.xml.rels', presentation_rels_xml)
  z.writestr('ppt/slideMasters/slideMaster1.xml', slide_master_xml)
  z.writestr('ppt/slideMasters/_rels/slideMaster1.xml.rels', master_rels_xml)
  z.writestr('ppt/slideLayouts/slideLayout1.xml', slide_layout_xml)
  z.writestr('ppt/slideLayouts/_rels/slideLayout1.xml.rels', layout_rels_xml)
  z.writestr('ppt/slides/slide1.xml', slide1_xml)
  z.writestr('ppt/slides/_rels/slide1.xml.rels', slide_rels)
  z.writestr('ppt/slides/slide2.xml', slide2_xml)
  z.writestr('ppt/slides/_rels/slide2.xml.rels', slide_rels)
  z.writestr('ppt/slides/slide3.xml', slide3_xml)
  z.writestr('ppt/slides/_rels/slide3.xml.rels', slide_rels)
  z.writestr('ppt/slides/slide4.xml', slide4_xml)
  z.writestr('ppt/slides/_rels/slide4.xml.rels', slide_rels)
  z.writestr('ppt/slides/slide5.xml', slide5_xml)
  z.writestr('ppt/slides/_rels/slide5.xml.rels', slide_rels)

print("Native PPTX generated successfully!")
