// // src/pages/fees/FeeDetailsPage.jsx

// import React, { useEffect, useState } from "react";

// import { useParams } from "react-router-dom";

// import styled from "styled-components";

// import api from "../../api/api.js";

// export default function FeeDetailsPage() {

//   const { feeId } = useParams();

//   const [data, setData] = useState(null);

//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchDetails();
//   }, []);

//   const fetchDetails = async () => {
//     try {

//       const res = await api.get(
//         `/api/fees/${feeId}/details`
//       );

//       setData(res.data);

//     } catch (err) {

//       console.error(err);

//     } finally {

//       setLoading(false);
//     }
//   };

//   const formatDate = (date) => {

//     if (!date) return "—";

//     return new Date(date).toLocaleString(
//       "en-GB",
//       {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//         hour: "2-digit",
//         minute: "2-digit",
//       }
//     );
//   };

//   if (loading) {
//     return <Center>Loading...</Center>;
//   }

//   const fee = data?.fee;

//   return (
//     <Page>

//       <Header>

//         <h1>
//           Fee Details
//         </h1>

//         <p>
//           {fee.student_name}
//         </p>

//       </Header>

//       <Grid>

//         <Card>
//           <Label>Semester</Label>
//           <Value>{fee.term}</Value>
//         </Card>

//         {/* <Card>
//           <Label>Class</Label>
//           <Value>{fee.class_name}</Value>
//         </Card> */}

//         <Card>
//           <Label>Total Due</Label>
//           <Value>
//             ₵{Number(fee.total_due).toLocaleString()}
//           </Value>
//         </Card>

//         <Card>
//           <Label>Amount Paid</Label>
//           <Value>
//             ₵{Number(fee.amount_paid).toLocaleString()}
//           </Value>
//         </Card>

//         <Card>
//           <Label>Outstanding</Label>
//           <Value>
//             ₵{Number(fee.outstanding_balance).toLocaleString()}
//           </Value>
//         </Card>

//         <Card>
//           <Label>Credit</Label>
//           <Value>
//             ₵{Number(fee.credit).toLocaleString()}
//           </Value>
//         </Card>

//         <Card>
//           <Label>Status</Label>
//           <Value>{fee.status}</Value>
//         </Card>

//         <Card>
//           <Label>Due Date</Label>
//           <Value>
//             {formatDate(fee.due_date)}
//           </Value>
//         </Card>

//         <Card>
//           <Label>Last Updated</Label>
//           <Value>
//             {formatDate(fee.last_updated)}
//           </Value>
//         </Card>

//       </Grid>

//       {/* <NotesCard>

//         <h3>Notes</h3>

//         <p>
//           {fee.notes || "No notes added"}
//         </p>

//       </NotesCard> */}

//       <PaymentsSection>

//         <h2>Payment History</h2>

//         {data.payments.length === 0 ? (

//           <Empty>
//             No payments recorded
//           </Empty>

//         ) : (

//           <PaymentTable>

//             <thead>

//               <tr>
//                 <th>Amount</th>
//                 <th>Recorded By</th>
//                 <th>Time</th>
//                 <th>Notes</th>
//               </tr>

//             </thead>

//             <tbody>

//               {data.payments.map((p) => (

//                 <tr key={p.id}>

//                   <td>
//                     ₵{Number(p.amount).toLocaleString()}
//                   </td>

//                   <td>
//                     {p.paid_by_name || "Unknown"}
//                   </td>

//                   <td>
//                     {formatDate(p.created_at)}
//                   </td>

//                   <td>
//                     {p.metadata?.note || "—"}
//                   </td>

//                 </tr>
//               ))}

//             </tbody>

//           </PaymentTable>
//         )}

//       </PaymentsSection>

//     </Page>
//   );
// }

// /* ================= STYLES ================= */

// const Page = styled.div`
//   padding: 2rem;
// `;

// const Header = styled.div`
//   margin-bottom: 2rem;
// `;

// const Grid = styled.div`
//   display: grid;

//   grid-template-columns:
//     repeat(auto-fit, minmax(220px,1fr));

//   gap: 1rem;
// `;

// const Card = styled.div`
//   background: white;

//   padding: 1.5rem;

//   border-radius: 16px;

//   box-shadow: 0 5px 20px rgba(0,0,0,0.08);
// `;

// const Label = styled.div`
//   color: #64748b;
// `;

// const Value = styled.div`
//   margin-top: 0.5rem;

//   font-size: 1.2rem;

//   font-weight: bold;
// `;

// const NotesCard = styled.div`
//   background: white;

//   padding: 2rem;

//   border-radius: 16px;

//   margin-top: 2rem;
// `;

// const PaymentsSection = styled.div`
//   margin-top: 3rem;
// `;

// const PaymentTable = styled.table`
//   width: 100%;

//   border-collapse: collapse;

//   background: white;

//   border-radius: 16px;

//   overflow: hidden;

//   th, td {
//     padding: 1rem;
//     border-bottom: 1px solid #e2e8f0;
//   }

//   th {
//     background: #1e293b;
//     color: white;
//   }
// `;

// const Empty = styled.div`
//   padding: 2rem;
// `;

// const Center = styled.div`
//   text-align: center;
//   padding: 5rem;
// `;



// src/pages/fees/FeeDetailsPage.jsx

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import api from "../../api/api.js";

const GlobalFonts = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Syne:wght@700;800&display=swap');
`;

/* ── Animations ── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: -600px 0; }
  100% { background-position: 600px 0; }
`;

/* ── Tokens ── */
const T = {
  navy: "#0f172a",
  slate: "#1e293b",
  mid: "#475569",
  soft: "#94a3b8",
  border: "#e2e8f0",
  bg: "#f8fafc",
  white: "#ffffff",
  accent: "#6366f1",
  accentL: "#eef2ff",
  green: "#10b981",
  greenL: "#d1fae5",
  amber: "#f59e0b",
  amberL: "#fef3c7",
  red: "#ef4444",
  redL: "#fee2e2",
};

/* ──────────────────────── Component ──────────────────────── */

export default function FeeDetailsPage() {
  const { feeId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchDetails(); }, []);

  const fetchDetails = async () => {
    try {
      const res = await api.get(`/api/fees/${feeId}/details`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit", month: "long", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  };

  if (loading) return <SkeletonPage />;

  const fee = data?.fee;

  const statusColor = (s = "") => {
    const v = s.toLowerCase();
    if (v === "paid") return { bg: T.greenL, fg: T.green };
    if (v === "overdue") return { bg: T.redL, fg: T.red };
    return { bg: T.amberL, fg: T.amber };
  };
  const sc = statusColor(fee.status);

  return (
    <>
      <GlobalFonts />
      <Page>

        {/* ── Header ── */}
        <Header>
          <HeaderInner>
            <Eyebrow>Fee Record</Eyebrow>
            <PageTitle>{fee.student_name}</PageTitle>
            <SubLine>
              <StatusBadge style={{ background: sc.bg, color: sc.fg }}>
                {fee.status}
              </StatusBadge>
              <span>·</span>
              <span>{fee.term}</span>
            </SubLine>
          </HeaderInner>
          <HeaderAccent />
        </Header>

        {/* ── Summary Cards ── */}
        <Section delay="0.05s">
          <SectionLabel>Summary</SectionLabel>
          <Grid>
            {[
              { label: "Total Due", value: `₵${Number(fee.total_due).toLocaleString()}`, accent: T.accent },
              { label: "Amount Paid", value: `₵${Number(fee.amount_paid).toLocaleString()}`, accent: T.green },
              { label: "Outstanding", value: `₵${Number(fee.outstanding_balance).toLocaleString()}`, accent: T.red },
              { label: "Credit", value: `₵${Number(fee.credit).toLocaleString()}`, accent: T.amber },
              { label: "Due Date", value: formatDate(fee.due_date), accent: T.mid },
              { label: "Last Updated", value: formatDate(fee.last_updated), accent: T.mid },
            ].map((c, i) => (
              <Card key={c.label} style={{ animationDelay: `${0.05 + i * 0.06}s` }}>
                <CardAccentBar style={{ background: c.accent }} />
                <CardLabel>{c.label}</CardLabel>
                <CardValue>{c.value}</CardValue>
              </Card>
            ))}
          </Grid>
        </Section>

        {/* ── Payment History ── */}
        <Section delay="0.4s">
          <SectionLabel>Payment History</SectionLabel>

          {data.payments.length === 0 ? (
            <EmptyState>
              <EmptyIcon>💳</EmptyIcon>
              <p>No payments recorded yet</p>
            </EmptyState>
          ) : (
            <TableWrapper>
              <TableScroll>
                <PaymentTable>
                  <thead>
                    <tr>
                      <Th>#</Th>
                      <Th>Amount</Th>
                      <Th>Recorded By</Th>
                      <Th>Date &amp; Time</Th>
                      <Th>Notes</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.payments.map((p, i) => (
                      <tr key={p.id}>
                        <Td muted>#{i + 1}</Td>
                        <Td bold green>₵{Number(p.amount).toLocaleString()}</Td>
                        <Td>{p.paid_by_name || "Unknown"}</Td>
                        <Td muted small>{formatDate(p.created_at)}</Td>
                        <Td muted>{p.metadata?.note || "—"}</Td>
                      </tr>
                    ))}
                  </tbody>
                </PaymentTable>
              </TableScroll>
              <TableFade />
            </TableWrapper>
          )}
        </Section>

      </Page>
    </>
  );
}

/* ── Skeleton loader ── */
function SkeletonPage() {
  return (
    <Page>
      <Header style={{ minHeight: 120 }}>
        <HeaderInner>
          <SkeletonBar w="80px" h="12px" />
          <SkeletonBar w="220px" h="28px" mt="12px" />
          <SkeletonBar w="140px" h="16px" mt="10px" />
        </HeaderInner>
      </Header>
      <Section delay="0s">
        <SkeletonBar w="80px" h="12px" mb="16px" />
        <Grid>
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </Grid>
      </Section>
    </Page>
  );
}

/* ──────────────────────── Styles ──────────────────────── */

const Page = styled.div`
  font-family: 'DM Sans', sans-serif;
  background: ${T.bg};
  min-height: 100vh;
  padding: clamp(1rem, 4vw, 2.5rem);
  box-sizing: border-box;
  max-width: 1200px;
  margin: 0 auto;
`;

/* Header */
const Header = styled.div`
  position: relative;
  background: ${T.navy};
  border-radius: 20px;
  padding: clamp(1.5rem, 4vw, 2.5rem) clamp(1.5rem, 4vw, 2.5rem);
  margin-bottom: clamp(1.5rem, 4vw, 2.5rem);
  overflow: hidden;
`;

const HeaderInner = styled.div`
  position: relative;
  z-index: 1;
`;

const HeaderAccent = styled.div`
  position: absolute;
  top: -60px; right: -60px;
  width: 260px; height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, ${T.accent}55 0%, transparent 70%);
  pointer-events: none;
`;

const Eyebrow = styled.p`
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${T.soft};
  margin: 0 0 0.5rem;
`;

const PageTitle = styled.h1`
  font-family: 'Syne', sans-serif;
  font-size: clamp(1.4rem, 5vw, 2.2rem);
  font-weight: 800;
  color: ${T.white};
  margin: 0 0 0.75rem;
  line-height: 1.15;
`;

const SubLine = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${T.soft};
  font-size: 0.9rem;
  flex-wrap: wrap;
`;

const StatusBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: capitalize;
`;

/* Sections */
const Section = styled.section`
  animation: ${fadeUp} 0.5s ease both;
  animation-delay: ${p => p.delay || "0s"};
  margin-bottom: clamp(1.5rem, 4vw, 2.5rem);
`;

const SectionLabel = styled.p`
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${T.soft};
  margin: 0 0 1rem;
`;

/* Cards Grid */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr));
  gap: clamp(0.75rem, 2vw, 1rem);

  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Card = styled.div`
  background: ${T.white};
  border-radius: 16px;
  padding: clamp(1rem, 3vw, 1.4rem);
  box-shadow: 0 2px 12px rgba(15,23,42,0.06);
  position: relative;
  overflow: hidden;
  animation: ${fadeUp} 0.45s ease both;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 24px rgba(15,23,42,0.1);
  }
`;

const CardAccentBar = styled.div`
  position: absolute;
  top: 0; left: 0;
  width: 4px;
  height: 100%;
  border-radius: 4px 0 0 4px;
`;

const CardLabel = styled.div`
  font-size: 0.75rem;
  font-weight: 500;
  color: ${T.soft};
  text-transform: uppercase;
  letter-spacing: 0.07em;
  margin-bottom: 0.5rem;
`;

const CardValue = styled.div`
  font-size: clamp(0.95rem, 2.5vw, 1.15rem);
  font-weight: 700;
  color: ${T.navy};
  line-height: 1.3;
  word-break: break-word;
`;

/* Table */
const TableWrapper = styled.div`
  background: ${T.white};
  border-radius: 18px;
  box-shadow: 0 2px 16px rgba(15,23,42,0.07);
  overflow: hidden;
  position: relative;
`;

const TableScroll = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  /* nice custom scrollbar */
  &::-webkit-scrollbar { height: 5px; }
  &::-webkit-scrollbar-track { background: ${T.border}; }
  &::-webkit-scrollbar-thumb { background: ${T.accent}; border-radius: 999px; }
`;

/* subtle right-edge fade hint on mobile */
const TableFade = styled.div`
  display: none;
  @media (max-width: 640px) {
    display: block;
    position: absolute;
    top: 0; right: 0;
    width: 32px;
    height: 100%;
    background: linear-gradient(to left, ${T.white}, transparent);
    pointer-events: none;
  }
`;

const PaymentTable = styled.table`
  width: 100%;
  min-width: 520px;
  border-collapse: collapse;
  font-size: 0.875rem;

  thead tr {
    background: ${T.navy};
  }

  tbody tr {
    transition: background 0.15s;
    &:hover { background: ${T.accentL}; }
    &:last-child td { border-bottom: none; }
  }
`;

const Th = styled.th`
  padding: 0.85rem 1rem;
  text-align: left;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #94a3b8;
  white-space: nowrap;
`;

const Td = styled.td`
  padding: 0.85rem 1rem;
  border-bottom: 1px solid ${T.border};
  color: ${p => p.muted ? T.mid : T.navy};
  font-size: ${p => p.small ? "0.8rem" : "0.875rem"};
  font-weight: ${p => p.bold ? 700 : 400};
  color: ${p => p.green ? T.green : p.muted ? T.mid : T.navy};
  white-space: ${p => p.small ? "nowrap" : "normal"};
`;

/* Empty state */
const EmptyState = styled.div`
  background: ${T.white};
  border-radius: 18px;
  padding: 3rem 2rem;
  text-align: center;
  box-shadow: 0 2px 16px rgba(15,23,42,0.07);
  color: ${T.soft};
  font-size: 0.9rem;

  p { margin: 0.5rem 0 0; }
`;

const EmptyIcon = styled.div`
  font-size: 2rem;
`;

/* Skeleton helpers */
const skeletonAnim = keyframes`
  to { background-position: 600px 0; }
`;

const SkeletonBar = styled.div`
  width: ${p => p.w || "100%"};
  height: ${p => p.h || "14px"};
  margin-top: ${p => p.mt || "0"};
  margin-bottom: ${p => p.mb || "0"};
  border-radius: 8px;
  background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
  background-size: 600px 100%;
  animation: ${skeletonAnim} 1.4s infinite linear;
`;

const SkeletonCard = styled.div`
  height: 90px;
  border-radius: 16px;
  background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
  background-size: 600px 100%;
  animation: ${skeletonAnim} 1.4s infinite linear;
`;