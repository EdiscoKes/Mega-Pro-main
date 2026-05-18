


// src/pages/fees/AdminFeesDashboard.jsx
import React, { useState, useEffect, useContext } from "react";
import styled from "styled-components";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";
import SelectSearch from "react-select";
import { useNavigate } from "react-router-dom";

const STATUS_COLORS = {
  paid: "#10b981",
  partial: "#f59e0b",
  pending: "#ef4444",
};



export default function AdminFeesDashboard() {
  const { user } = useContext(AuthContext);
  // const TERM_OPTIONS = generateTermOptions(2);

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [fees, setFees] = useState([]);
  const [filteredFees, setFilteredFees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTerm, setSelectedTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [semesters, setSemesters] = useState([]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedFee, setSelectedFee] = useState(null);
  const [feeToDelete, setFeeToDelete] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const navigate = useNavigate();

  // const [formData, setFormData] = useState({
  //   student_id: "",
  //   class_id: "",
  //   term: "",
  //   total_due: "",
  // });

  const [formData, setFormData] = useState({
  student_id: "",
  class_id: "",
  term: "",
  total_due: "",
  due_date: "",
  notes: "",
});


  const [paymentData, setPaymentData] = useState({
    amount: "",
    metadata: "",
  });

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // const [studentsRes, classesRes, feesRes] = await Promise.all([
      //   api.get("/api/students"),
      //   api.get("/api/classes"),
      //   api.get("/api/fees/all"),
      // ]);

      const [
  studentsRes,
  classesRes,
  feesRes,
  semestersRes
] = await Promise.all([
  api.get("/api/students"),
  api.get("/api/classes"),
  api.get("/api/fees/all"),
  api.get("/grade-page/semesters"),
]);


      const getArray = (res) => {
        const data = res.data;
        if (Array.isArray(data)) return data;
        if (data?.data) return data.data;
        if (data?.students) return data.students;
        if (data?.classes) return data.classes;
        if (data?.fees) return data.fees;
        return [];
      };

      setStudents(getArray(studentsRes));
      setClasses(getArray(classesRes));
      setFees(getArray(feesRes));
      setFilteredFees(getArray(feesRes));
      setSemesters(semestersRes.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Failed to load data");
      setStudents([]);
      setClasses([]);
      setFees([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILTERING ================= */
  useEffect(() => {
    let data = [...fees];
    if (searchTerm) {
      data = data.filter(f => 
        f.student_name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedTerm) data = data.filter(f => f.term === selectedTerm);
    if (selectedStatus) data = data.filter(f => f.status === selectedStatus);
    setFilteredFees(data);
  }, [searchTerm, selectedTerm, selectedStatus, fees]);

  /* ================= STATS ================= */
  const stats = fees.reduce(
    (acc, f) => {
      acc.totalDue += Number(f.total_due || 0);
      acc.totalPaid += Number(f.amount_paid || 0);
      acc.outstanding += Number(f.outstanding_balance || 0);
      acc.credit += Number(f.credit || 0);
      return acc;
    },
    { totalDue: 0, totalPaid: 0, outstanding: 0, credit: 0 }
  );

  /* ================= CREATE FEE ================= */
  const handleStudentChange = async (studentId) => {
    setFormData({ ...formData, student_id: studentId });
    
    if (studentId) {
      try {
        const res = await api.get(`/api/students/${studentId}`);
        setSelectedStudent(res.data);
        setFormData(prev => ({
          ...prev,
          class_id: res.data.current_class_id || "",
        }));
      } catch (err) {
        console.error(err);
      }
    } else {
      setSelectedStudent(null);
      setFormData(prev => ({ ...prev, class_id: "" }));
    }
  };


const handleCreateFee = async () => {
 

  try {
    // await api.post("/api/fees/create", {
    //   student_id: formData.student_id,
    //   class_id: formData.class_id || null,
    //   term: formData.term,
    //   total_due: Number(formData.total_due),
    // });

  await api.post("/api/fees/create", {
  student_id: formData.student_id,
  class_id: formData.class_id || null,
  term: formData.term,
  total_due: Number(formData.total_due),
  due_date: formData.due_date || null,
  notes: formData.notes,
});

    alert("Fee record created successfully!");
    setShowCreateModal(false);
    // setFormData({ student_id: "", class_id: "", term: "", total_due: "" });

    setFormData({
  student_id: "",
  class_id: "",
  term: "",
  total_due: "",
  due_date: "",
  notes: "",
});
    setSelectedStudent(null);

    // Force immediate refresh
    await fetchData();  // ← Ensures table shows new class
  } catch (err) {
    console.error(err);
    alert("Failed to create fee");
  }
};
  /* ================= RECORD PAYMENT ================= */
  const handleRecordPayment = async () => {
    const amount = Number(paymentData.amount);
    if (amount <= 0) {
      alert("Amount must be greater than zero");
      return;
    }

    try {
      await api.post("/api/fees/payment", {
        fee_id: selectedFee.id,
        amount,
        metadata: paymentData.metadata ? { note: paymentData.metadata } : {},
      });

      alert("Payment recorded!");
      setShowPaymentModal(false);
      setPaymentData({ amount: "", metadata: "" });
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  /* ================= DELETE FEE ================= */
  const handleDeleteFee = async () => {
    if (!feeToDelete) return;

    if (!window.confirm("Are you sure you want to delete this fee record? This cannot be undone.")) return;

    try {
      await api.delete(`/api/fees/${feeToDelete.id}`);
      alert("Fee record deleted successfully!");
      setShowDeleteModal(false);
      setFeeToDelete(null);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Failed to delete fee record");
    }
  };

  /* ================= PDF EXPORT ================= */
  const exportToPDF = () => {
    if (filteredFees.length === 0) {
      alert("No data to export");
      return;
    }

    import("jspdf").then(({ jsPDF }) => {
      import("jspdf-autotable").then(({ default: autoTable }) => {
        const doc = new jsPDF("l", "mm", "a4");

        doc.setFontSize(20);
        doc.text("School Fees Report", 14, 22);
        doc.setFontSize(12);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 32);

        const tableData = filteredFees.map((f, i) => [
          i + 1,
          f.student_name || "Unknown",
          f.class_name || "-",
          f.term || "-",
          `₵${Number(f.total_due || 0).toLocaleString()}`,
          `₵${Number(f.amount_paid || 0).toLocaleString()}`,
          `₵${Number(f.outstanding_balance || 0).toLocaleString()}`,
          (f.status || "pending").toUpperCase(),
        ]);

        autoTable(doc, {
          head: [["#", "Student", "Class","Total Due", "Paid", "Balance", "Status"]],
          body: tableData,
          startY: 40,
          styles: { fontSize: 10, cellPadding: 6 },
          headStyles: { fillColor: [30, 41, 59], textColor: 255 },
          alternateRowStyles: { fillColor: [248, 250, 252] },
        });

        doc.save(`fees-report-${new Date().toISOString().split("T")[0]}.pdf`);
      });
    });
  };

  if (user?.role !== "admin") {
    return <Center>Unauthorized Access</Center>;
  }






  const formatDate = (dateString) => {

  if (!dateString) return "—";

  const date = new Date(dateString);

  return date.toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  ).replace(
    /(\d{4})$/,
    ", $1"
  );
};


const studentOptions = students.map((s) => ({
  value: s.id,
  label: `${s.first_name} ${s.last_name} (${s.admission_no || "No ID"})`,
}));


  return (
    <Page>
      <Container>
        <Header>
          <Title>Fees Management Dashboard</Title>
          <Subtitle>Track payments, balances & credits</Subtitle>
        </Header>

        <StatsGrid>
          <StatCard color="#3b82f6">
            <StatValue>₵{stats.totalDue.toLocaleString()}</StatValue>
            <StatLabel>Total Due</StatLabel>
          </StatCard>
          <StatCard color="#10b981">
            <StatValue>₵{stats.totalPaid.toLocaleString()}</StatValue>
            <StatLabel>Total Paid</StatLabel>
          </StatCard>
          <StatCard color="#ef4444">
            <StatValue>₵{stats.outstanding.toLocaleString()}</StatValue>
            <StatLabel>Outstanding</StatLabel>
          </StatCard>
          <StatCard color="#8b5cf6">
            <StatValue>₵{stats.credit.toLocaleString()}</StatValue>
            <StatLabel>Credits</StatLabel>
          </StatCard>
        </StatsGrid>

        <Controls>
          <SearchInput
            placeholder="Search student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select value={selectedTerm} onChange={(e) => setSelectedTerm(e.target.value)}>
           <option value="">All Semesters</option>
            {/* {TERM_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))} */}
            {semesters.map((semester) => (
  <option
    key={semester.id}
    value={semester.name}
  >
    {semester.name}
  </option>
))}

          </Select>
          <Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="partial">Partial</option>
            <option value="pending">Pending</option>
          </Select>
          <Button primary onClick={() => setShowCreateModal(true)}>
            + New Fee Record
          </Button>
          <Button onClick={exportToPDF}>📄 Export PDF</Button>
        </Controls>

        {loading ? (
          <Center>Loading fees...</Center>
        ) : filteredFees.length === 0 ? (
          <Center>No fee records found</Center>
        ) : (
      


          <TableContainer>
  <Table>
    <thead>
  <tr>
    <Th>#</Th>
    <Th>Student</Th>
    <Th>Class</Th>
    <Th>Semester</Th>
    <Th>Total Due</Th>
    <Th>Paid</Th>
    <Th>Balance</Th>
    <Th>Status</Th>
    <Th>Actions</Th>
  </tr>
</thead>

<tbody>
  {filteredFees.map((f, i) => (
    <Tr key={f.id} overdue={Number(f.outstanding_balance || 0) > 0}>
      <Td>{i + 1}</Td>

      <Td>
        <strong>{f.student_name}</strong>
      </Td>

      <Td>
        <span
          style={{
            color:
              f.class_name === "No Class Assigned"
                ? "#9ca3af"
                : "#1e293b",
            fontWeight:
              f.class_name === "No Class Assigned"
                ? "normal"
                : "600",
          }}
        >
          {f.class_name || "No Class Assigned"}
        </span>
      </Td>

      <Td>
        {f.term}
      </Td>

      <Td>₵{Number(f.total_due || 0).toLocaleString()}</Td>

      <Td>₵{Number(f.amount_paid || 0).toLocaleString()}</Td>

      <Td bold={Number(f.outstanding_balance || 0) > 0}>
        ₵{Number(f.outstanding_balance || 0).toLocaleString()}
      </Td>

      <Td>
        <StatusBadge color={STATUS_COLORS[f.status || "pending"]}>
          {(f.status || "pending").toUpperCase()}
        </StatusBadge>
      </Td>

      {/* <Td>
        <ActionBtn
          onClick={() => {
            setSelectedFee(f);
            setShowPaymentModal(true);
          }}
        >
          Record Payment
        </ActionBtn>

        <DeleteBtn
          onClick={() => {
            setFeeToDelete(f);
            setShowDeleteModal(true);
          }}
        >
          Delete
        </DeleteBtn>
      </Td> */}

      <Td>
  <ViewBtn
    onClick={() => navigate(`/admin/fees/${f.id}`)}
  >
    View Details
  </ViewBtn>

  <ActionBtn
    onClick={() => {
      setSelectedFee(f);
      setShowPaymentModal(true);
    }}
  >
    Record Payment
  </ActionBtn>

  <DeleteBtn
    onClick={() => {
      setFeeToDelete(f);
      setShowDeleteModal(true);
    }}
  >
    Delete
  </DeleteBtn>
</Td>

    </Tr>
  ))}
</tbody>
    

  </Table>
</TableContainer>
        )}
      </Container>

      {/* Create Fee Modal */}
      {showCreateModal && (
        <ModalBackdrop onClick={() => setShowCreateModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Create New Fee Record</h3>
          

            <FormGroup>
  <Label>Student *</Label>

  <SelectSearch
    options={studentOptions}

    value={
      studentOptions.find(
        (option) =>
          option.value === formData.student_id
      ) || null
    }

    onChange={(selectedOption) =>
      handleStudentChange(
        selectedOption?.value || ""
      )
    }

    placeholder="Search student..."

    isClearable

    styles={{
      control: (base) => ({
        ...base,
        minHeight: "2px",
        borderRadius: "12px",
        borderColor: "#e2e8f0",
        boxShadow: "none",
        fontSize: "1rem",
      }),

      menu: (base) => ({
        ...base,
        zIndex: 9999,
      }),

      option: (base, state) => ({
        ...base,
        backgroundColor: state.isFocused
          ? "#eff6ff"
          : "white",
        color: "#111827",
        padding: "12px",
        cursor: "pointer",
      }),
    }}
  />
</FormGroup>

            {selectedStudent && (
              <FormGroup>
                <Label>Current Class (Auto-set)</Label>
                <Input
                  value={selectedStudent.class_name || "No class assigned"}
                  readOnly
                  style={{ background: "#f3f4f6", color: "#6b7280" }}
                />
              </FormGroup>
            )}

            <FormGroup>
             <Label>Semester</Label>
              <Select
                value={formData.term}
                onChange={(e) => setFormData({ ...formData, term: e.target.value })}
              >
                <option value="">
              Select semester...
            </option>

            {semesters.map((semester) => (
              <option
                key={semester.id}
                value={semester.name}
              >
                {semester.name}
              </option>

                            ))}
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Total Due (₵) *</Label>
              <Input
                type="number"
                min="0"
                value={formData.total_due}
                onChange={(e) => setFormData({ ...formData, total_due: e.target.value })}
                placeholder="50000"
              />
            </FormGroup>

            <FormGroup>
  <Label>Due Date</Label>
  <Input
    type="date"
    value={formData.due_date}
    onChange={(e) =>
      setFormData({
        ...formData,
        due_date: e.target.value,
      })
    }
  />
</FormGroup>



<FormGroup>
              <Label>Notes (optional)</Label>
              <Textarea
                value={paymentData.metadata}
                onChange={(e) => setPaymentData({ ...paymentData, metadata: e.target.value })}
                placeholder="e.g., Paid via bank transfer"
                
              />
            </FormGroup>

            <ButtonRow>
              <Button primary onClick={handleCreateFee}>
                Save Fee
              </Button>
              <Button onClick={() => setShowCreateModal(false)}>Cancel</Button>
            </ButtonRow>
          </Modal>
        </ModalBackdrop>
      )}

      {/* Record Payment Modal */}
      {showPaymentModal && selectedFee && (
        <ModalBackdrop onClick={() => setShowPaymentModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Record Payment</h3>
            <p><strong>Student:</strong> {selectedFee.student_name}</p>
            {/* <p><strong>Term:</strong> {selectedFee.term}</p> */}
            <p>
  <strong>Semester:</strong>
  {" "}
  {selectedFee.term}
</p>
            <p><strong>Outstanding:</strong> ₵{Number(selectedFee.outstanding_balance || 0).toLocaleString()}</p>
            <FormGroup>
              <Label>Amount Paid (₵)</Label>
              <Input
                type="number"
                min="1"
                value={paymentData.amount}
                onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
              />
            </FormGroup>

            {/* <FormGroup>
  <Label>Due Date</Label>

  <Input
    type="date"
    value={formData.due_date}
    onChange={(e) =>
      setFormData({
        ...formData,
        due_date: e.target.value,
      })
    }
  />
</FormGroup> */}



            <FormGroup>
              <Label>Notes (optional)</Label>
              <Textarea
                value={paymentData.metadata}
                onChange={(e) => setPaymentData({ ...paymentData, metadata: e.target.value })}
                placeholder="e.g., Paid via bank transfer"
              />
            </FormGroup>
            <ButtonRow>
              <Button primary onClick={handleRecordPayment}>
                Record Payment
              </Button>
              <Button onClick={() => setShowPaymentModal(false)}>Cancel</Button>
            </ButtonRow>
          </Modal>
        </ModalBackdrop>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && feeToDelete && (
        <ModalBackdrop onClick={() => setShowDeleteModal(false)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <h3>Delete Fee Record</h3>
            <p><strong>Student:</strong> {feeToDelete.student_name}</p>
            <p><strong>Term:</strong> {feeToDelete.term}</p>
            <p><strong>Balance:</strong> ₵{Number(feeToDelete.outstanding_balance || 0).toLocaleString()}</p>
            <p style={{ color: "#ef4444" }}>
              This will delete the fee and all its payment history. Are you sure?
            </p>
            <ButtonRow>
              <Button danger onClick={handleDeleteFee}>
                Yes, Delete
              </Button>
              <Button onClick={() => setShowDeleteModal(false)}>Cancel</Button>
            </ButtonRow>
          </Modal>
        </ModalBackdrop>
      )}
    </Page>
  );
}

/* ================= STYLES ================= */
const Page = styled.div`background:#f1f5f9; min-height:100vh; padding:2rem 1rem;`;
const Container = styled.div`max-width:1400px; margin:auto;`;
const Header = styled.div`text-align:center; margin-bottom:3rem;`;
const Title = styled.h1`font-size:2.8rem; color:#1e293b;`;
const Subtitle = styled.p`color:#64748b; font-size:1.2rem;`;
const StatsGrid = styled.div`display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:1.5rem; margin:2rem 0;`;
const StatCard = styled.div`background:${p=>p.color}20; border-radius:16px; padding:2rem; text-align:center; border:2px solid ${p=>p.color}40;`;
const StatValue = styled.div`font-size:2.8rem; font-weight:bold; color:${p=>p.color};`;
const StatLabel = styled.div`font-size:1.1rem; color:#4b5563; margin-top:0.5rem;`;
const Controls = styled.div`display:flex; gap:1rem; flex-wrap:wrap; margin:2rem 0; align-items:end;`;
const SearchInput = styled.input`padding:1rem; border-radius:12px; border:1px solid #e2e8f0; width:300px; font-size:1rem;`;
const Select = styled.select`padding:1rem; border-radius:12px; border:1px solid #e2e8f0; min-width:180px;`;
const Button = styled.button`
  padding:1rem 2rem; border:none; border-radius:12px; font-weight:600; cursor:pointer;
  background:${p=>p.primary?"#3b82f6":"#6b7280"}; color:white;
  transition:all 0.2s;
  &:hover{opacity:0.9; transform:translateY(-2px);}
  &.danger { background:#ef4444; }
`;
const TableContainer = styled.div`background:white; border-radius:16px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.1); overflow-x:auto;`;
const Table = styled.table`width:100%; min-width:1000px; border-collapse:collapse;`;
const Th = styled.th`background:#1e293b; color:white; padding:1.2rem; text-align:left;`;
const Tr = styled.tr`
  &:nth-child(even){background:#f8fafc;}
  background:${p => p.overdue ? "#fee2e2" : "transparent"};
`;
const Td = styled.td`padding:1.2rem; border-bottom:1px solid #e2e8f0; font-weight:${p=>p.bold?"bold":"normal"};`;
const StatusBadge = styled.span`padding:0.5rem 1rem; border-radius:50px; color:white; background:${p=>p.color}; font-weight:bold;`;
const ActionBtn = styled.button`background:#10b981; color:white; border:none; padding:0.6rem 1.2rem; border-radius:8px; cursor:pointer; font-weight:600; margin-right:0.5rem;`;
const DeleteBtn = styled.button`background:#ef4444; color:white; border:none; padding:0.6rem 1.2rem; border-radius:8px; cursor:pointer; font-weight:600;`;
// // const ModalBackdrop = styled.div`position:fixed; inset:0; background:rgba(0,0,0,0.7); display:grid; place-items:center; z-index:1000;`;
// const Modal = styled.div`background:white; padding:2rem; border-radius:20px; width:90%; max-width:500px; box-shadow:0 20px 60px rgba(0,0,0,0.3);`;
// const FormGroup = styled.div`margin-bottom:1.5rem;`;
// const Label = styled.label`display:block; margin-bottom:0.5rem; font-weight:600; color:#374151;`;
// const Input = styled.input`width:100%; padding:1rem; border-radius:12px; border:1px solid #e2e8f0; font-size:1rem;`;
// const Textarea = styled.textarea`width:100%; padding:1rem; border-radius:12px; border:1px solid #e2e8f0; min-height:100px; font-size:1rem;`;
// const ButtonRow = styled.div`display:flex; gap:1rem; justify-content:flex-end; margin-top:2rem;`;
// const Center = styled.div`text-align:center; padding:5rem; color:#64748b; font-size:1.5rem;`;


const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  display: grid;
  place-items: center;
  z-index: 1000;
  padding: 1rem; /* prevents edge cutoff on mobile */
`;

const Modal = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;      /* KEY FIX */
  overflow-y: auto;      /* KEY FIX */
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);

  display: flex;
  flex-direction: column;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;


const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #374151;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: auto;   /* pushes buttons to bottom nicely */
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
  background: white;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  font-size: 1rem;
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  min-height: 100px;
  font-size: 1rem;
`;


const Center = styled.div`
  text-align: center;
  padding: 5rem;
  color: #64748b;
  font-size: 1.5rem;
`;



const ViewBtn = styled.button`
  background:#3b82f6;
  color:white;
  border:none;
  padding:0.6rem 1rem;
  border-radius:8px;
  cursor:pointer;
  font-weight:600;
  margin-right:0.5rem;
`;