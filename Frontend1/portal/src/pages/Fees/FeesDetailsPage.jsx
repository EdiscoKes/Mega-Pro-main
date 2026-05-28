// src/pages/fees/FeeDetailsPage.jsx

import React, { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import styled from "styled-components";

import api from "../../api/api.js";

export default function FeeDetailsPage() {

  const { feeId } = useParams();

  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {

      const res = await api.get(
        `/api/fees/${feeId}/details`
      );

      setData(res.data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);
    }
  };

  const formatDate = (date) => {

    if (!date) return "—";

    return new Date(date).toLocaleString(
      "en-GB",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  if (loading) {
    return <Center>Loading...</Center>;
  }

  const fee = data?.fee;

  return (
    <Page>

      <Header>

        <h1>
          Fee Details
        </h1>

        <p>
          {fee.student_name}
        </p>

      </Header>

      <Grid>

        <Card>
          <Label>Semester</Label>
          <Value>{fee.term}</Value>
        </Card>

        {/* <Card>
          <Label>Class</Label>
          <Value>{fee.class_name}</Value>
        </Card> */}

        <Card>
          <Label>Total Due</Label>
          <Value>
            ₵{Number(fee.total_due).toLocaleString()}
          </Value>
        </Card>

        <Card>
          <Label>Amount Paid</Label>
          <Value>
            ₵{Number(fee.amount_paid).toLocaleString()}
          </Value>
        </Card>

        <Card>
          <Label>Outstanding</Label>
          <Value>
            ₵{Number(fee.outstanding_balance).toLocaleString()}
          </Value>
        </Card>

        <Card>
          <Label>Credit</Label>
          <Value>
            ₵{Number(fee.credit).toLocaleString()}
          </Value>
        </Card>

        <Card>
          <Label>Status</Label>
          <Value>{fee.status}</Value>
        </Card>

        <Card>
          <Label>Due Date</Label>
          <Value>
            {formatDate(fee.due_date)}
          </Value>
        </Card>

        <Card>
          <Label>Last Updated</Label>
          <Value>
            {formatDate(fee.last_updated)}
          </Value>
        </Card>

      </Grid>

      {/* <NotesCard>

        <h3>Notes</h3>

        <p>
          {fee.notes || "No notes added"}
        </p>

      </NotesCard> */}

      <PaymentsSection>

        <h2>Payment History</h2>

        {data.payments.length === 0 ? (

          <Empty>
            No payments recorded
          </Empty>

        ) : (

          <PaymentTable>

            <thead>

              <tr>
                <th>Amount</th>
                <th>Recorded By</th>
                <th>Time</th>
                <th>Notes</th>
              </tr>

            </thead>

            <tbody>

              {data.payments.map((p) => (

                <tr key={p.id}>

                  <td>
                    ₵{Number(p.amount).toLocaleString()}
                  </td>

                  <td>
                    {p.paid_by_name || "Unknown"}
                  </td>

                  <td>
                    {formatDate(p.created_at)}
                  </td>

                  <td>
                    {p.metadata?.note || "—"}
                  </td>

                </tr>
              ))}

            </tbody>

          </PaymentTable>
        )}

      </PaymentsSection>

    </Page>
  );
}

/* ================= STYLES ================= */

const Page = styled.div`
  padding: 2rem;
`;

const Header = styled.div`
  margin-bottom: 2rem;
`;

const Grid = styled.div`
  display: grid;

  grid-template-columns:
    repeat(auto-fit, minmax(220px,1fr));

  gap: 1rem;
`;

const Card = styled.div`
  background: white;

  padding: 1.5rem;

  border-radius: 16px;

  box-shadow: 0 5px 20px rgba(0,0,0,0.08);
`;

const Label = styled.div`
  color: #64748b;
`;

const Value = styled.div`
  margin-top: 0.5rem;

  font-size: 1.2rem;

  font-weight: bold;
`;

const NotesCard = styled.div`
  background: white;

  padding: 2rem;

  border-radius: 16px;

  margin-top: 2rem;
`;

const PaymentsSection = styled.div`
  margin-top: 3rem;
`;

const PaymentTable = styled.table`
  width: 100%;

  border-collapse: collapse;

  background: white;

  border-radius: 16px;

  overflow: hidden;

  th, td {
    padding: 1rem;
    border-bottom: 1px solid #e2e8f0;
  }

  th {
    background: #1e293b;
    color: white;
  }
`;

const Empty = styled.div`
  padding: 2rem;
`;

const Center = styled.div`
  text-align: center;
  padding: 5rem;
`;