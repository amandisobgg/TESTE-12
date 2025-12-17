import React, { useState } from "react";
import vendedorController from "../../controller/vendedorController";
import { buscarCEP } from "../../services/cepService";
import "./vendedorForm.css";

export default function VendedorForm({ onSaved }) {
  const [form, setForm] = useState({
    id: null,
    nome: "",
    cpf: "",
    email: "",
    telefone: "",
    cep: "",
    logradouro: "",
    bairro: "",
    cidade: "",
    uf: "",
    cargo: "",
    salario: "",
    admissao: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "cpf") {
      const apenasNumeros = value.replace(/\D/g, "");
      if (apenasNumeros.length <= 11) {
        setForm(prev => ({ ...prev, [name]: apenasNumeros }));
      }
      return;
    }

    if (name === "telefone") {
      const apenasNumeros = value.replace(/\D/g, "");
      if (apenasNumeros.length <= 11) {
        setForm(prev => ({ ...prev, [name]: apenasNumeros }));
      }
      return;
    }

    setForm(prev => ({ ...prev, [name]: value }));

    if (name === "cep" && value.replace(/\D/g, "").length === 8) {
      carregarEndereco(value);
    }
  };

  const carregarEndereco = async (cep) => {
    const endereco = await buscarCEP(cep);
    if (endereco) {
      setForm(prev => ({
        ...prev,
        logradouro: endereco.logradouro || "",
        bairro: endereco.bairro || "",
        cidade: endereco.cidade || "",
        uf: endereco.uf || "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.cpf.length !== 11) {
      alert("CPF deve ter exatamente 11 dígitos!");
      return;
    }

    if (form.email && !form.email.includes("@")) {
      alert("Email deve conter @!");
      return;
    }

    if (form.telefone && form.telefone.length !== 11) {
      alert("Telefone deve ter 11 dígitos (DDD + 9 dígitos)!");
      return;
    }

    const dados = {
      ...form,
      id: Date.now(),
      salario: Number(form.salario || 0),
    };

    vendedorController.adicionarVendedor(dados);

    if (onSaved) onSaved();

    alert("Vendedor salvo com sucesso!");

    setForm({
      id: null,
      nome: "",
      cpf: "",
      email: "",
      telefone: "",
      cep: "",
      logradouro: "",
      bairro: "",
      cidade: "",
      uf: "",
      cargo: "",
      salario: "",
      admissao: "",
    });
  };

  const bloquearEnter = (e) => {
    if (e.key === "Enter") e.preventDefault();
  };

  return (
    <form className="vendedor-form" onSubmit={handleSubmit}>
      <h2>Cadastro de Vendedor</h2>

      <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} onKeyDown={bloquearEnter} required />
      <input name="cpf" placeholder="CPF (11 dígitos)" value={form.cpf} onChange={handleChange} onKeyDown={bloquearEnter} required />
      <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} onKeyDown={bloquearEnter} />
      <input name="telefone" placeholder="Telefone (DDD + 9 dígitos)" value={form.telefone} onChange={handleChange} onKeyDown={bloquearEnter} />

      <input name="cep" placeholder="CEP" value={form.cep} onChange={handleChange} onKeyDown={bloquearEnter} required />
      <input name="logradouro" placeholder="Logradouro" value={form.logradouro} readOnly />
      <input name="bairro" placeholder="Bairro" value={form.bairro} readOnly />
      <input name="cidade" placeholder="Cidade" value={form.cidade} readOnly />
      <input name="uf" placeholder="UF" value={form.uf} readOnly />

      <input name="cargo" placeholder="Cargo" value={form.cargo} onChange={handleChange} onKeyDown={bloquearEnter} />
      <input name="salario" placeholder="Salário (R$)" type="number" step="0.01" value={form.salario} onChange={handleChange} onKeyDown={bloquearEnter} />
      <input name="admissao" type="date" value={form.admissao} onChange={handleChange} onKeyDown={bloquearEnter} />

      <button type="submit" className="btn-salvar">Salvar</button>
    </form>
  );
}